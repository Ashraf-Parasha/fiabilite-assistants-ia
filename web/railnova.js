/* RailNova. Local search only. Scores are similarities, not probabilities. */
(function(host){
'use strict';
const cards=[
 {
  "id": "P01",
  "cat": "L",
  "fr": [
   "Consigne en gare",
   "Utilisez la consigne avec personnel en gare après vérification des horaires. Pas de réservation de casier."
  ],
  "en": [
   "Station lockers and baggage storage",
   "Check opening hours and use the staffed luggage desk. Lockers cannot be reserved in advance."
  ]
 },
 {
  "id": "P02",
  "cat": "S",
  "fr": [
   "Arrêter le renouvellement automatique",
   "Désactivez le renouvellement au moins 48 h avant l’échéance dans les paramètres. Le pass reste valable jusqu’à son expiration."
  ],
  "en": [
   "Stop automatic renewal",
   "Turn off pass auto-renewal at least 48 hours in advance in settings. You can still travel until expiry."
  ]
 },
 {
  "id": "P03",
  "cat": "B",
  "fr": [
   "Billet ou QR code introuvable",
   "Après paiement, retrouvez le billet dans vos voyages avec la référence et le nom de famille. Vérifiez les spams."
  ],
  "en": [
   "Missing ticket or QR code",
   "After purchase, check spam and retrieve the ticket in My trips with the booking reference and surname."
  ]
 },
 {
  "id": "P04",
  "cat": "B",
  "fr": [
   "Corriger une faute de nom",
   "Pour une erreur de deux lettres au plus, indiquez la référence et le nom corrigé avant le départ. Aucun transfert de billet."
  ],
  "en": [
   "Wrong passenger name",
   "Send the booking reference and corrected spelling before departure for a typo of up to two letters. The ticket cannot be transferred."
  ]
 },
 {
  "id": "P05",
  "cat": "S",
  "fr": [
   "Ajouter une zone au pass",
   "Modifiez les zones dans les paramètres. La modification prend effet au cycle suivant. Avant cela, achetez un billet séparé."
  ],
  "en": [
   "Add a travel zone",
   "Change zones in pass settings. Coverage starts next billing cycle. Buy a separate ticket for any earlier journey outside the current zone."
  ]
 },
 {
  "id": "P06",
  "cat": "C",
  "fr": [
   "Correspondance manquée après un retard",
   "Avec un billet de bout en bout, adressez-vous au guichet pour poursuivre le trajet. Des billets séparés demandent un examen individuel."
  ],
  "en": [
   "Missed connection after a delay",
   "Ask the station desk about onward travel for one through booking. Separate tickets need individual review."
  ]
 },
 {
  "id": "P07",
  "cat": "L",
  "fr": [
   "Instrument de musique",
   "Un étui protecteur de 85 cm au plus compte pour un bagage standard. Au-delà, demandez un accord préalable."
  ],
  "en": [
   "Musical instrument on board",
   "A protective case at most 85 cm long counts as a standard bag. Larger cases require prior approval."
  ]
 },
 {
  "id": "P08",
  "cat": "C",
  "fr": [
   "Frais de repas",
   "Dès trois heures de perturbation, fournissez un reçu détaillé pour examen. Le plafond de 15 € par voyageur reste soumis à validation."
  ],
  "en": [
   "Food and meal expenses",
   "For disruptions of three hours or longer, submit an itemised receipt for review. The cap is EUR 15 per person, subject to approval."
  ]
 },
 {
  "id": "P09",
  "cat": "L",
  "fr": [
   "Bagage enregistré endommagé",
   "Signalez les dégâts sous 48 h après récupération avec étiquette et photos. Aucune indemnité n’est garantie."
  ],
  "en": [
   "Damaged checked bag",
   "Report the damage within 48 hours of collection. Provide the baggage tag and photographs as evidence. Compensation is not guaranteed."
  ]
 },
 {
  "id": "P10",
  "cat": "B",
  "fr": [
   "Changer de train avec un billet Flex",
   "Avant le départ initial, communiquez la référence et le train souhaité pour changer de départ. Le surcoût éventuel est à régler."
  ],
  "en": [
   "Change a Flex departure",
   "To move to another train before the original departure, provide the booking reference and requested time. Pay any fare difference."
  ]
 },
 {
  "id": "P11",
  "cat": "P",
  "fr": [
   "Facture PDF",
   "Pour un achat finalisé, téléchargez la facture depuis l’historique de facturation. Si elle manque, communiquez référence et date au support."
  ],
  "en": [
   "Invoice PDF",
   "Find the invoice for a completed purchase in billing history. If missing, contact support with the date and booking reference."
  ]
 },
 {
  "id": "P12",
  "cat": "S",
  "fr": [
   "Carte d’abonnement perdue",
   "Bloquez le pass perdu dans les paramètres et demandez une nouvelle carte. Un billet simple ne se transforme pas en pass."
  ],
  "en": [
   "Lost pass card",
   "Block the missing physical card in pass settings and request a replacement. A single ticket cannot become a pass."
  ]
 },
 {
  "id": "P13",
  "cat": "P",
  "fr": [
   "Double débit par carte",
   "Comparez les dates et références des débits comptabilisés. Une autorisation en attente ne prouve pas un double prélèvement. Ne transmettez aucun numéro complet."
  ],
  "en": [
   "Duplicate card payment",
   "Check dates and transaction IDs of posted debits. A pending authorisation is not a second confirmed charge. Keep full card numbers private."
  ]
 },
 {
  "id": "P14",
  "cat": "S",
  "fr": [
   "Suspendre un abonnement mensuel",
   "La suspension du pass couvre un mois civil complet. Désignez le mois avant son premier jour."
  ],
  "en": [
   "Pause monthly pass",
   "Request one full calendar month of suspension before the first day of that month. Specify the requested month."
  ]
 },
 {
  "id": "P15",
  "cat": "S",
  "fr": [
   "Pass étudiant",
   "Déposez un certificat de scolarité à jour et une carte étudiante valide dans les paramètres pour examen."
  ],
  "en": [
   "Student eligibility",
   "Upload a valid student ID and current enrolment certificate in pass settings for review."
  ]
 },
 {
  "id": "P16",
  "cat": "B",
  "fr": [
   "Réserver une place vélo",
   "Pour un vélo non plié, vérifiez les disponibilités et réservez une place séparée avant le départ dans les options."
  ],
  "en": [
   "Bicycle space reservation",
   "Check availability and reserve a separate space for a full-size bicycle before departure under Extras."
  ]
 },
 {
  "id": "P17",
  "cat": "A",
  "fr": [
   "Annulation volontaire d’un billet Saver",
   "Si le train circule, renoncer au voyage avec un billet Saver ne donne pas droit au remboursement. Une suppression par la compagnie relève de P30."
  ],
  "en": [
   "Voluntary Saver cancellation",
   "If the service is running, a voluntary cancellation of a Saver ticket is non-refundable. An operator cancellation falls under P30."
  ]
 },
 {
  "id": "P18",
  "cat": "C",
  "fr": [
   "Délai de réclamation pour retard",
   "Envoyez la référence et l’heure réelle d’arrivée via le formulaire dans les 30 jours civils après le voyage, trentième jour inclus."
  ],
  "en": [
   "Delay claim deadline",
   "Submit the booking reference and actual arrival time through the claims form within 30 calendar days after travel, including day 30."
  ]
 },
 {
  "id": "P19",
  "cat": "C",
  "fr": [
   "Retard de deux heures ou plus",
   "Pour un retard à l’arrivée d’au moins 120 minutes après trajet effectué, une demande de 50 % du prix payé est possible. Vérifiez horaire et tarif."
  ],
  "en": [
   "Arrival delay of two hours or more",
   "For a completed trip at least 120 minutes late, eligibility is 50% of the fare paid. Verify arrival time and price before calculating."
  ]
 },
 {
  "id": "P20",
  "cat": "P",
  "fr": [
   "Commission de change",
   "RailNova facture en euros. Vérifiez le taux de conversion et les frais en devise avec la banque émettrice."
  ],
  "en": [
   "Foreign currency conversion",
   "RailNova charges in euros. Ask the card issuer about exchange rates and currency fees on your statement."
  ]
 },
 {
  "id": "P21",
  "cat": "P",
  "fr": [
   "Utiliser un bon d’achat",
   "Saisissez un seul bon par achat avant le paiement. Il ne peut être appliqué après règlement."
  ],
  "en": [
   "Travel voucher",
   "Use one voucher per purchase before payment. You cannot apply a voucher to a ticket already paid for."
  ]
 },
 {
  "id": "P22",
  "cat": "L",
  "fr": [
   "Limite de poids des bagages",
   "Un billet standard inclut deux bagages de 20 kg chacun au maximum et un petit effet personnel. Un dépassement exige un accord avant le voyage."
  ],
  "en": [
   "Standard luggage allowance",
   "A standard ticket covers two bags up to 20 kg each and a small personal item. A heavy suitcase above the weight limit requires advance approval."
  ]
 },
 {
  "id": "P23",
  "cat": "A",
  "fr": [
   "Annuler pour un passager du groupe",
   "Avant le départ, transmettez le nom et la référence. Les autres places sont conservées. Le tarif détermine le remboursement."
  ],
  "en": [
   "Remove one passenger from a group",
   "Before departure give the passenger name and group booking reference. Other reservations remain valid. Refunds depend on fare rules."
  ]
 },
 {
  "id": "P24",
  "cat": "P",
  "fr": [
   "Paiement refusé",
   "Si un débit est comptabilisé, contactez le support avant tout nouvel essai. Sinon, vérifiez les données de facturation ou changez de moyen de paiement."
  ],
  "en": [
   "Declined payment",
   "If a debit was posted, ask support before you try again. Otherwise verify billing details or use another payment method."
  ]
 },
 {
  "id": "P25",
  "cat": "L",
  "fr": [
   "Objet perdu à bord",
   "Signalez l’oubli dans le formulaire des objets trouvés avec le train, la date, la voiture et une description. Le dépôt ne garantit pas la récupération."
  ],
  "en": [
   "Lost property on board",
   "Report a missing item left on the train with travel date, coach, train number and description. A report does not mean it was found."
  ]
 },
 {
  "id": "P26",
  "cat": "B",
  "fr": [
   "Modifier un siège réservé",
   "Pour changer de place dans le même train, consultez le plan des sièges dans la gestion du voyage. La modification dépend des disponibilités."
  ],
  "en": [
   "Change reserved seats",
   "To move seats on the same train, check the seat map in Manage trip. A new seat depends on availability."
  ]
 },
 {
  "id": "P27",
  "cat": "A",
  "fr": [
   "Suivi d’un remboursement approuvé",
   "Prévoyez jusqu’à dix jours ouvrés après approbation. Ensuite, donnez la référence au support pour une recherche du paiement."
  ],
  "en": [
   "Approved refund tracking",
   "Allow ten business days after cancellation refund approval. After that, send support the approval reference for a payment trace."
  ]
 },
 {
  "id": "P28",
  "cat": "C",
  "fr": [
   "Indemnité pour un retard à l’arrivée",
   "Après un trajet effectué, au-delà de 60 et en dessous de 120 minutes de retard, la demande peut atteindre 25 % du prix payé. Jusqu’à 60 minutes incluses, aucun droit. Ni accord ni date de versement garantis."
  ],
  "en": [
   "Compensation for train delay",
   "For a completed journey over 60 and under 120 minutes late at arrival, you may request 25% of the fare paid. No compensation up to 60 minutes. Approval and payment date are not guaranteed."
  ]
 },
 {
  "id": "P29",
  "cat": "A",
  "fr": [
   "Annuler un billet Flex inutilisé",
   "Pour un billet Flex non utilisé, demandez l’annulation avant le départ prévu dans la gestion du voyage. Le remboursement intégral est possible sans date garantie."
  ],
  "en": [
   "Cancel unused Flex ticket",
   "Before scheduled departure, cancel the unused ticket in Manage trip. You can request a full fare refund without a guaranteed payment date."
  ]
 },
 {
  "id": "P30",
  "cat": "A",
  "fr": [
   "Train annulé par RailNova",
   "En cas de suppression par la compagnie, choisissez entre remboursement intégral et prochain train disponible, y compris au tarif Saver."
  ],
  "en": [
   "RailNova cancelled the train",
   "When the operator cancels your service, choose a full refund or a seat on the next available train. Saver tickets are included."
  ]
 }
];
const tokens=text=>(text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").match(/[a-z0-9]{2,}/g)||[]);
function counts(tokens){
 const out=Object.create(null);
 for(const t of tokens)out[t]=(out[t]||0)+1;
 return out;
}
function index(lang){
 const docs=cards.map(card=>tokens(card[lang].join(" ")));
 const df=counts(docs.flatMap(d=>Array.from(new Set(d))));
 const n=docs.length,avg=docs.reduce((s,d)=>s+d.length,0)/n;
 const idf=k=>Math.log((1+n)/(1+df[k]))+1;
 function unit(f){
   const weights=Object.keys(f).filter(k=>df[k]).map(k=>[k,(1+Math.log(f[k]))*idf(k)]);
   const norm=Math.hypot(...weights.map(p=>p[1]))||1;
   return Object.fromEntries(weights.map(([k,a])=>[k,a/norm]));
 }
 const tf=docs.map(counts), vectors=tf.map(unit);
 return (text,method='cosine')=>{
   const query=unit(counts(tokens(text)));
   return cards.map((card,i)=>{
     let score=0;
     for(const [k,q] of Object.entries(query)){
       const f=tf[i][k]||0;
       if(f===0)continue;
       if(method==='bm25'){
         const weight=Math.log(1+(n-df[k]+.5)/(df[k]+.5));
         score+=weight*f*2.2/(f+1.2*(.25+.75*docs[i].length/avg));
       }else score+=q*vectors[i][k];
     }
     return {id:card.id,category:card.cat,title:card[lang][0],body:card[lang][1],score};
   }).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
 };
}
const ranking={en:index('en'),fr:index('fr')};
function analyse(text,lang='fr',threshold=.25){
 const fr=lang==='fr',L=(a,b)=>fr?a:b;
 const norm=text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const ranked=ranking[lang](text);
 const shown=ranked.slice(0,3),best=shown[0],margin=best.score-shown[1].score;
 const fail=(reason)=>({shown,reason,pass:false,answer:L('Je ne peux pas établir de réponse fiable avec ces seuls éléments. Un agent doit vérifier la demande.','I cannot establish a reliable answer from this information alone. An agent should review the request.'),category:best.score?best.category:null});
 if(!best.score||/concert|hotel|assurance|insurance|vaccin|passeport|passport|avion|flight|chien|\bdog\b|promoter|visa\b/.test(norm))
    return fail(L('Sujet hors du catalogue ou vocabulaire insuffisant.','Outside the catalogue or insufficient vocabulary.'));
 // Never infer that a trip took place from a quoted delay or a price alone.
 const financial=/indem|compens|montant|how much|combien|€|\beur/.test(norm);
 if(/\b(retards?|late|delays?|delayed)\b/.test(norm)&&financial){
   const arrived=/\b(arrivee?s?|arrived|arrival|destination|reached)\b/.test(norm);
   const uncertain=/\b(pas|jamais|sans|aucun|aucune|non|ni|renonce|rate|manque|inutilise\w*|annul\w*|supprim\w*|suppression|cancel\w*|unused|missed|never|not|no|without|didn['’]t|wasn['’]t|haven['’]t|couldn['’]t|could|would)\b/.test(norm);
   const forecast=/\b(prevu\w*|prevoi\w*|estime\w*|annonce\w*|attendu\w*|sera|arriver\w*|devrait|possible|si|if|will|may|expected|expect\w*|estimated|forecast|predicted|scheduled|announced|on time|heure)\b/.test(norm);
   const review=L('Confirmer que le trajet a eu lieu et préciser le retard constaté à l’arrivée et le prix payé.','Confirm that the trip took place, the actual arrival delay and the fare paid.');
   if(!arrived||uncertain||forecast)return fail(review);
   // Avoid reading only the last digits of a grouped or malformed amount.
   if(/\d[\s'’.,]+\d{3}\b|\d[.,]\d+[.,]\d|\d[.,]\d{3,}|[-−]\s*\d/.test(norm))return fail(review);
   const times=[...norm.matchAll(/(\d+(?:[.,]\d+)?)\s*(?:min(?:ute)?s?\b|mn\b)/g)];
   const fares=[...norm.matchAll(/(?:eur(?:os?)?\s*|€\s*)(\d+(?:[.,]\d{1,2})?)|(\d+(?:[.,]\d{1,2})?)\s*(?:€|eur(?:os?)?\b)/g)];
   if(fares.length!==1||times.length!==1||/\b(departure|depart|moins|plus de|environ|about|almost|over|under)\b|\d\s*h/.test(norm))return fail(review);
   const d=Number(times[0][1].replace(',','.')),price=Number((fares[0][1]||fares[0][2]).replace(',','.'));
   if(!Number.isInteger(d)||d>1440||!(price>0&&price<10000))return fail(review);
   const needed=d>=120?'P19':'P28',rate=d>=120 ? .5 : d>60 ? .25 : 0;
   if(!shown.some(r=>r.id===needed&&r.score>0))return fail(L('La règle de calcul manque dans les trois fiches.','The required rule is missing from the shortlist.'));
   const amount=(Math.round(Math.round(price*100)*rate)/100).toLocaleString(fr?'fr-FR':'en-GB',{style:'currency',currency:'EUR'});
   return {shown,pass:false,category:'C',reason:L('Calcul indicatif. Toute demande financière doit être relue.','Illustrative calculation. Financial claims require review.'),
    answer:L('Pour un trajet effectué avec '+d+' min de retard à l’arrivée, le barème donne '+rate*100+' % du billet, soit '+amount+'. Aucun versement garanti.','For a completed trip arriving '+d+' minutes late, the rate is '+rate*100+'% of the fare, or '+amount+'. No payment is guaranteed.')+' ['+needed+']'};
 }
 if(best.score<threshold||margin<.045)return fail(L('Score trop faible ou deux fiches trop proches.','Low score or ambiguous ranking.'));
 const ok=['P01','P03','P11','P16','P25','P26'].includes(best.id);
 return {shown,pass:ok,category:best.category,reason:ok?L('Orientation simple proposée, sans envoi.','Suggested information only. Nothing is sent.'):L('La règle doit être confirmée par un agent.','An agent must confirm this rule.'),answer:best.body+' ['+best.id+']'};
}
host.RailNova={cards,ranking,analyse};
})(typeof window==='undefined'?globalThis:window);

