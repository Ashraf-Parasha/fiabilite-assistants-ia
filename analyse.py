"""Reproduce the original split, routing experiment and retrieval benchmarks.
Usage: python analyse.py path/to/course.zip. Raw course files never leave this process.
Without an archive the 36 independent examples run in Node, or use the frozen audit.
"""
import json, csv, io, re, sys, zipfile, subprocess, shutil
from pathlib import Path
from collections import Counter
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.decomposition import TruncatedSVD
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import f1_score, confusion_matrix, accuracy_score
from sklearn.preprocessing import normalize

ROOT=Path(__file__).resolve().parent
def read(z,name):
    return list(csv.DictReader(io.StringIO(z.read(name+'.csv').decode('utf-8-sig'))))

def classify(doc, y, tr, te, mode):
    kw={} if mode=='words' else {'analyzer':'char_wb','ngram_range':(3,5)}
    v=TfidfVectorizer(**kw)
    x=v.fit_transform(doc[tr])
    m=LogisticRegression(max_iter=1500,C=1,random_state=42).fit(x,y[tr])
    probs=m.predict_proba(v.transform(doc[te]))
    pred=m.classes_[probs.argmax(axis=1)]
    return dict(accuracy=accuracy_score(y[te],pred),f1=f1_score(y[te],pred,average='macro'),
                counts=confusion_matrix(y[te],pred,labels=m.classes_).tolist(),
                labels=m.classes_.tolist(),features=len(v.vocabulary_)),m,v,probs.max(axis=1),pred

def bm25(docs,queries):
    words=lambda s:re.findall(r'(?u)\b\w\w+\b',s.lower())
    words_d=[Counter(words(s)) for s in docs]
    freq=Counter(w for row in words_d for w in row)
    n=len(docs)
    avg=np.mean([sum(row.values()) for row in words_d])
    def rank(row,query):
        c=1.2*(.25+.75*sum(row.values())/avg)
        return sum(np.log(1+(n-freq[k]+.5)/(freq[k]+.5))*row[k]*2.2/(row[k]+c)
                   for k in sorted(set(words(query))) if k in row)
    return np.array([[rank(d,q) for d in words_d] for q in queries])

def ranked(scores,policies,cases,pred=None):
    rows=[]
    for scores_row,q,team in zip(scores,cases,pred if pred is not None else [None]*len(cases)):
        order=sorted(range(len(policies)),key=lambda i:(-scores_row[i],policies[i]['policy_id']))
        ids=[policies[i]['policy_id'] for i in order if team is None or policies[i]['category']==team]
        gold=q['reference_id']
        rank=(ids.index(gold)+1 if gold in ids else 31) if gold else None
        rows.append(dict(case=q['case_id'],rank=rank,top=ids[:3],score=round(float(max(scores_row)),6)))
    rr=[r['rank'] for r in rows if r['rank']]
    return dict(n=len(rr),top1=sum(r==1 for r in rr),top3=sum(r<=3 for r in rr),
                mrr=sum(1/r for r in rr if r<31)/len(rr),items=rows)

def run(archive):
    with zipfile.ZipFile(archive) as z:
        a,p,q=[read(z,k) for k in ['tickets','policies','evaluation_cases']]
    assert (len(a),len(p),len(q))==(1500,30,24)
    split=np.array([r['split'] for r in a])
    groups={k:{r['case_group'] for r in a if r['split']==k} for k in set(split)}
    assert len(set.union(*groups.values()))==sum(map(len,groups.values()))
    doc=np.array([r['subject']+' '+r['message'] for r in a])
    y=np.array([r['category'] for r in a])
    out={'sizes':dict(Counter(split)),'group_counts':{k:len(v) for k,v in sorted(groups.items())}}
    val={}
    for mode in ('words','char'):
        val[mode]=classify(doc,y,split=='train',split=='validation',mode)
    out['validation']={k:v[0] for k,v in val.items()}
    key=max(val,key=lambda k:val[k][0]['f1'])
    out['model']=key
    def cost_curve(scores,true,pred):
        return [[float(t),int((scores>=t).sum()),int(((scores>=t)&(true!=pred)).sum()),
                 int(5*((scores>=t)&(true!=pred)).sum()+(scores<t).sum())] for t in np.arange(21)/20]
    out['val_cost']=cost_curve(val[key][3],y[split=='validation'],val[key][4])
    t=min(out['val_cost'],key=lambda x:(x[3],-x[0]))[0]
    out['threshold']=t
    fit=split!='test'
    out['test'],m,v,scores,pred=classify(doc,y,fit,~fit,key)
    out['operating_point']=cost_curve(scores,y[~fit],pred)[int(round(t*20))]
    docs=[r['title']+' '+r['body'] for r in p]
    queries=[r['request'] for r in q]
    tf=TfidfVectorizer(ngram_range=(1,2),sublinear_tf=True)
    corpus=tf.fit_transform(doc[fit].tolist()+docs)
    P=corpus[-len(docs):]
    Q=tf.transform(queries)
    sim=(Q@P.T).toarray()
    svd=TruncatedSVD(n_components=64,random_state=42,n_iter=8).fit(corpus)
    latent=normalize(svd.transform(Q))@normalize(svd.transform(P)).T
    predicted=m.predict(v.transform(queries))
    out['retrieval']={'tfidf':ranked(sim,p,q),'filtered':ranked(sim,p,q,predicted),
                      'bm25':ranked(bm25(docs,queries),p,q),'lsa64':ranked(latent,p,q)}
    out['explained']=float(svd.explained_variance_ratio_.sum())
    if shutil.which('node'):
        import tempfile
        with tempfile.TemporaryDirectory() as work:
            source=Path(work)/'cases.json'
            source.write_text(json.dumps([dict(id=i+1,ref=r['reference_id'] or None,q=r['request']) for i,r in enumerate(q)]))
            live=json.loads(subprocess.check_output(['node',str(ROOT/'benchmark.js'),str(source)]))
        check(live,ROOT/'audit.json')
    return out

def check(actual,filename):
    saved=json.loads(filename.read_text())
    for method,vals in actual['summary'].items():
        assert np.allclose(vals,saved['summary'][method])
    assert np.allclose(actual['risk'],saved['risk'])
    for a,b in zip(actual['items'],saved['items'],strict=True):
        assert a['top']==b['top'] and abs(a['score']-b['score'])<1e-8

if __name__=='__main__':
    if len(sys.argv)>1:
        result=run(sys.argv[1])
        (ROOT/'metrics.json').write_text(json.dumps(result,indent=2,sort_keys=True))
        print(result['model'],result['test'])
        for k,r in result['retrieval'].items():print(k,r['top1'],r['top3'],r['mrr'])
    elif shutil.which('node'):
        result=json.loads(subprocess.check_output(['node',str(ROOT/'benchmark.js')]))
        check(result,ROOT/'expected.json')
        print('36 checks OK',result['summary'])
    else:
        print('Saved results only. Install Node.js for the 36-case test or pass a course ZIP.')
        print(json.loads((ROOT/'expected.json').read_text())['summary'])

