"""Four silent vector studies rendered by the original Manim camera.
Python 3.12 · python scenes.py [1..4] · requires FFmpeg and DejaVu Sans.
"""
from pathlib import Path
import math,sys,subprocess
import numpy as np
import cairocffi as cairo
cairo.install_as_pycairo()
from manimlib.camera.camera import Camera
from manimlib.mobject.geometry import Line, Dot, Circle, Rectangle, Arc, Polygon
from PIL import Image,ImageDraw,ImageFont
from matplotlib.font_manager import findfont,FontProperties
from functools import lru_cache

FPS=24
OUT=Path(__file__).resolve().parent
mint,blue,violet,grey,white='#83efd5','#86baff','#c8aeff','#4d6680','#eef7ff'
def v(x,y):return np.array([x,y,0.])
def ease(x):
    x=max(0,min(1,x))
    return x*x*(3-2*x)
def step(t,start,duration=2.7):return ease((t-start)/duration)
@lru_cache(None)
def font(size,bold):
    return ImageFont.truetype(findfont(FontProperties(family='DejaVu Sans',weight='bold' if bold else 'normal')),size)
def render(num):
    cam=Camera(pixel_width=1280,pixel_height=720,background_color='#081321',frame_rate=FPS)
    key=['routing','cosine','retrieval','audit'][num-1]
    command=['ffmpeg','-loglevel','error','-y','-f','rawvideo','-s','1280x720','-pix_fmt','rgb24','-r',str(FPS),'-i','-','-an','-vcodec','libx264','-threads','2','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',str(OUT/(key+'.mp4'))]
    proc=subprocess.Popen(command,stdin=subprocess.PIPE)
    for frame in range(16*FPS):
        t=frame/FPS
        things=[];labels=[]
        def draw(a,b,c=grey,w=2):
            if np.linalg.norm(np.array(a)-np.array(b))>.0001:things.append(Line(v(*a),v(*b),color=c,stroke_width=w))
        def dot(x,y,c=mint,r=.06):things.append(Dot(v(x,y),color=c,radius=r))
        def box(x,y,w,h,c=grey,fill='#10233a'):
            things.append(Rectangle(width=w,height=h,stroke_width=2,color=c,fill_color=fill,fill_opacity=1).move_to(v(x,y)))
        def text(x,y,s,c=white,n=32,b=False):
            labels.append(((640+x*90,360-y*90),s,c,font(n,b)))
        def arrow(x,y,dx,dy,col):
            draw((x,y),(x+dx,y+dy),col,5)
            tip=v(x+dx,y+dy);d=v(dx,dy)/math.hypot(dx,dy);p=v(-d[1],d[0])
            things.append(Polygon(tip,tip-d*.26+p*.13,tip-d*.26-p*.13,color=col,fill_opacity=1,stroke_width=1))
        draw((-6.15,2.77),(6.1,2.77),'#334967')
        text(-5.43,3.15,'RAILNOVA',mint,21,True)
        text(0,3.15,['TF-IDF    ·    300','cos(θ)','RAG','P28  /  Q01'][num-1],white,27,True)
        for i in range(4):dot(5.2+.25*i,3.15,mint if i<=int(t/4) else grey,.055)
        draw((-6.15,-2.61),(6.14,-2.61),grey,1)
        draw((-6.15,-2.61),(-6.15+12.29*t/16,-2.61),mint,3)
        if num==1:
            # Counts on the same held-out split. The strings illustrate tokenisation.
            text(0,2.1,'“Train delay”',white,37,True)
            for i,(label,n,c,start) in enumerate([('delay',227,blue,1.4),('del   ela   lay',251,mint,7.8)]):
                y=1.04-1.42*i
                active=step(t,start,2.45)
                colour=c if t>=start-.8 else grey
                text(-4.6,y,label,colour,29,True)
                a,b=-2.83,3.54
                draw((a,y),(b,y),'#1c344b',36)
                draw((a,y),(a+(b-a)*n/300*active,y),colour,35)
                if active>0:
                    text(4.95,y,f'{round(active*n)} / 300',c,32,True)
                for k in (100,200):
                    xx=a+(b-a)*k/300
                    draw((xx,y-.28),(xx,y+.28),'#081321',2)
            if t>=10.3:
                x1=a+(b-a)*227/300
                x2=a+(b-a)*251/300
                draw((x1,.72),(x1,-.03),white,2)
                draw((x1,.32),(x1+(x2-x1)*step(t,10.3,.8),.32),white,3)
                draw((x2,.32),(x2,-.03),white,2)
                text(0,-1.80,'251   −   227   =   +24',mint,36,True)
        elif num==2:
            x,y=-4.5,-1.69
            for i in range(7):draw((x+i*.83,y),(x+i*.83,2.1),'#1a324a',1)
            for i in range(5):draw((x,y+i*.92),(.5,y+i*.92),'#1a324a',1)
            a=math.radians(83-64*step(t,3.25,8))
            arrow(x,y,4.69,0,blue);arrow(x,y,3.8*math.cos(a),3.8*math.sin(a),mint)
            text(.5,y,'q',blue,33,True)
            text(x+4.24*math.cos(a),y+4.24*math.sin(a),'d',mint,33,True)
            things.append(Arc(start_angle=0,angle=a,radius=1.2,arc_center=v(x,y),color=violet,stroke_width=4))
            text(3.43,1.58,'θ = %.0f°'%math.degrees(a),violet,40)
            text(3.43,.34,'cos(θ) = %.2f'%math.cos(a),white,38,True)
            for i in range(25):draw((1.22+i*.185,-.68),(1.22+i*.185,-1.29),mint if i<25*math.cos(a) else grey,10)
            text(3.43,-1.94,'(q · d)  /  (‖q‖ ‖d‖)',blue,26)
        elif num==3:
            box(-4.8,0,2.57,2.68,blue);text(-4.8,.72,'Q01',blue,29,True)
            text(-4.8,.03,'75 min',white,33);text(-4.8,-.7,'80 €',white,35)
            for i,(p,c) in enumerate([('P29',violet),('P28',mint),('P19',blue)]):
                y=1.63-i*1.63
                linecol=c if t>1+i else grey
                draw((-3.5,0),(-1.32,y),linecol,2)
                u=step(t,.4+i*.86,2.25);dot(-3.5+u*2.18,u*y,linecol,.09)
                box(0,y,2.6,1.09,linecol);text(0,y,p,linecol,33,True)
                if t>5 and i<2:draw((1.3,y),(3.26,0),linecol,3)
            box(4.6,0,2.65,2.68,mint if t>=10 else grey)
            text(4.6,.68,'P28' if t>=10 else '?',mint,31)
            if t>7:text(4.6,0,'80 × 0.25',white,31)
            if t>11:text(4.6,-.74,'20 €',mint,39,True)
            text(0,-2.35,'TF-IDF' if t<5 else 'k = 2' if t<10 else '60 < 75 < 120',white,23)
        else:
            text(0,2.09,'Q01    ·    80 €    ·    +75 min',white,37,True)
            for i,(s,c) in enumerate([('20 €',mint),('48 h',violet),('80 €',violet)]):
                x=(i-1)*4.1
                box(x,.22,3.35,2.15,c if t>=2+i*3.4 else grey)
                text(x,.58,s,white,44,True)
                text(x,-.29,['P28','P28','Qwen'][i],blue,27)
                u=step(t,1.7+3.46*i,1.26)
                if i==0:
                    draw((x-.3,-1.54),(x-.08,-1.54-u*.24),c,6)
                    draw((x-.08,-1.54-u*.24),(x-.08+u*.53,-1.54-u*.24+u*.62),c,6)
                else:
                    for side in (-1,1):draw((x-.3*u,-1.5+side*.3*u),(x+.3*u,-1.5-side*.3*u),c,6)
            if t>12:text(0,-2.27,'20 €  ≠  80 €',mint,28,True)
        cam.reset();cam.capture_mobjects(things)
        pic=Image.fromarray(cam.pixel_array[:,:,:3].copy(),'RGB')
        pen=ImageDraw.Draw(pic)
        for xy,label,color,face in labels:pen.text(xy,label,fill=color,font=face,anchor='mm')
        proc.stdin.write(pic.tobytes())
    proc.stdin.close()
    if proc.wait():raise RuntimeError('ffmpeg')
if __name__=='__main__':
    for n in sys.argv[1:] or range(1,5):render(int(n))

