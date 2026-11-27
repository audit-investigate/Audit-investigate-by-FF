new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});

{
const CATS=["Risque de marché / prix","Risque concurrentiel","Risque opérationnel / industriel","Risque financier / liquidité","Risque réglementaire","Risque de change","Risque lié aux partenaires","Risque environnemental / juridique","Risque d'estimation comptable"];
const OPS=["Certification sans réserve","Certification sans réserve, avec une observation sur une incertitude significative liée à la continuité d'exploitation","Certification avec réserve (désaccord sur les comptes)","Refus de certifier"];
const F='font-family="Big Shoulders Display,sans-serif" font-weight="700"';
const SIM=co=>`Opinion simulée à partir des chiffres publiés, à but pédagogique : ce n'est pas l'opinion réelle des commissaires aux comptes de ${co}.`;

/* =============== LES QUATRE SALLES · EXERCICE 2025 =============== */
const ROOMS=[
{id:"snep",name:"Le bureau du DAF · SNEP",co:"SNEP",flag:"Maroc · chimie & PVC",digit:"7",mj:"le gardien de la SNEP",
 docs:[
  {t:"Pièce 1 · Résultats annuels 2025 (MMAD)",l:["Chiffre d'affaires : <span class=n>745,7</span> (+17,7 % vs 2024)","Résultat d'exploitation : <span class=n>−157,1</span>","Résultat net : <span class=n>−192,5</span>","Résultat net consolidé : <span class=n>−185,2</span>"]},
  {t:"Pièce 2 · Indicateurs du 4e trimestre 2025",l:["Endettement financier : <span class=n>820,7 MMAD</span> (−1 % vs fin 2024)","Investissements : <span class=n>37,4 MMAD</span> (−46 %)"]},
  {t:"Pièce 3 · Note de l'expert-comptable",l:["Le résultat d'exploitation 2024 (<span class=n>−51,9 MMAD</span>) incluait une reprise exceptionnelle de <span class=n>155 MMAD</span> (frais de démarrage et de mise en service)","Prix moyen du PVC : environ <span class=n>−8 %</span> en 2025","Concurrence accrue et importations soutenues","Droit d'importation sur le PVC relevé à 10 %, mesures antidumping en vigueur"]}],
 m:[
  {t:"Le tiroir du bureau",p:"Revue analytique",q:"Un cadenas à 2 molettes. Gravé dessus : « Ce que la SNEP perd sur 100 dirhams vendus en 2025. » Marge nette en %, arrondie, sans signe.",c:"Constat : en 2025, la SNEP perd environ 26 DH pour 100 DH de chiffre d'affaires (contre 12 en 2024).",a:"26",len:2,h:"Résultat net ÷ chiffre d'affaires : 192,5 ÷ 745,7."},
  {t:"Le coffre mural",p:"Comparabilité des exercices",q:"Clavier à 2 chiffres. Étiquette : « Comparez ce qui est comparable ». Retraitez 2024 de sa reprise exceptionnelle : de combien de MMAD le résultat d'exploitation s'est-il réellement amélioré en 2025 ?",c:"Constat : une fois 2024 retraité de la reprise exceptionnelle de 155 MMAD (−206,9), le résultat d'exploitation s'est en réalité amélioré d'environ 50 MMAD en 2025.",a:"50",len:2,h:"2024 retraité : −51,9 − 155 = −206,9. Comparez avec −157,1."},
  {t:"L'ordinateur portable",p:"Analyse de l'endettement",q:"Mot de passe à 3 chiffres : « La dette pèse combien de % du chiffre d'affaires 2025 ? »",c:"Constat : l'endettement financier (820,7 MMAD) représente environ 110 % du chiffre d'affaires 2025.",a:"110",len:3,h:"820,7 ÷ 745,7."}],
 risk:[["Importations soutenues et pratiques de dumping",1],["Prix moyen du PVC en baisse d'environ 8 %",0],["Fiabilisation des nouvelles installations",2],["Pertes de 192,5 MMAD et dette supérieure au chiffre d'affaires",3]],
 rc:"Risques inhérents : concurrence des importations (dumping), baisse du prix du PVC, fiabilisation industrielle, liquidité.",
 riskH:"Le dumping, c'est la concurrence. Des pertes avec une dette plus lourde que le chiffre d'affaires, c'est la liquidité.",
 cert:{a:1,why:["Le chiffre d'affaires progresse de 17,7 %","Pertes qui se creusent (−192,5 MMAD) et dette de 820,7 MMAD supérieure au chiffre d'affaires","Le directeur général a changé","Les investissements ont baissé de 46 %"],w:1,
  no:"Le terminal CAC refuse. Avec des pertes qui se creusent et une dette plus lourde que le chiffre d'affaires, la survie de l'entreprise doit apparaître dans votre rapport.",note:SIM("la SNEP")},
 T:{intro:"Une odeur de thé à la menthe refroidi… Le DAF est parti précipitamment. Les rideaux sont tirés, on n'y voit rien.",
  dark:"Il fait trop sombre pour distinguer quoi que ce soit. Il faudrait laisser entrer le jour.",
  light:"Les rideaux s'écartent sur les cheminées de l'usine de Mohammedia. La lumière du soir envahit le bureau.",
  lightAgain:"Les rideaux sont déjà ouverts. Au loin, l'usine tourne toujours.",
  wrong:"Clac. La molette revient à zéro.",
  opened:["Le tiroir glisse en grinçant.","Le coffre s'entrouvre avec un déclic sourd.","L'écran du portable s'allume : session ouverte."],
  reveal:"Le tableau de l'usine pivote sur son clou… un coffre mural était caché derrière !",
  after:"La cartographie est enregistrée. Le terminal CAC attend devant la porte.",
  certBefore:"Écran du terminal CAC : « Travaux incomplets. Cartographie des risques non validée. »",
  certAgain:"L'avis est déjà rendu.",
  exit:"La porte en cèdre ne bouge pas. Une plaque en laiton : « Sortie après l'avis du commissaire aux comptes ».",
  done:"Le terminal CAC tamponne le rapport. Un clic métallique : la porte du DAF se déverrouille.",
  lines:["Le DAF a laissé son thé à moitié bu. Il est parti vite… pourquoi ?","2025 a l'air pire que 2024. Mais 2024 était gonflé par un élément exceptionnel : il faut comparer ce qui est comparable.","Au Maroc, la loi 17-95 charge le commissaire aux comptes de certifier la régularité et la sincérité des comptes."],
  hints:["Les fenêtres ne servent pas qu'à regarder dehors.","Le tiroir veut savoir combien la SNEP perd sur 100 DH vendus.","Les tableaux ne sont pas toujours vissés au mur. Le coffre veut des chiffres comparables.","Le portable compare la dette au chiffre d'affaires.","","Le terminal CAC attend devant la porte."]},
 objs:{curtain:{k:"light"},drawer:{k:"lock",n:0},painting:{k:"lock",n:1,reveal:1},laptop:{k:"pc",n:2},cac:{k:"cert"},exit:{k:"exit"},
  teapot:{k:"decoy",say:"Du thé à la menthe, froid depuis des heures. Le DAF n'a même pas fini son verre."},
  parapheur:{k:"decoy",say:"Le parapheur du DAF, vide. Ici, c'est le commissaire aux comptes qui aura le dernier mot."},
  ficus:{k:"decoy",say:"Un ficus assoiffé. Vous grattez la terre : rien, à part un vieux trombone."},bin:{k:"decoy",say:"Des brouillons de budget raturés. Le DAF a recommencé ses prévisions trois fois…"},shelf:{k:"decoy",say:"Le CGNC, la loi 17-95 sur les SA, des rapports annuels… et beaucoup de poussière."},rug:{k:"decoy",say:"Vous soulevez le tapis berbère. Juste le carrelage, et un dirham perdu."}}},

{id:"braskem",name:"Le miroir brésilien · Braskem",co:"Braskem",flag:"Brésil · pétrochimie & PVC",digit:"5",mj:"le contremaître",
 docs:[
  {t:"Pièce 1 · Résultats 2025",l:["Chiffre d'affaires net : <span class=n>70,7 Md R$</span> (−9 %)","Perte nette attribuable aux actionnaires : <span class=n>9,88 Md R$</span>","Perte nette consolidée : <span class=n>10,96 Md R$</span>","EBITDA récurrent : <span class=n>3,16 Md R$</span> (5,76 Md R$ en 2024)"]},
  {t:"Pièce 2 · Bilan au 31/12/2025",l:["Dette nette ajustée : <span class=n>7,5 Md US$</span> ; dette brute : <span class=n>9,4 Md US$</span>","Levier dette nette / EBITDA : <span class=n>14,74x</span> (7,42x fin 2024)","Trésorerie : <span class=n>2,1 Md US$</span>, dont une ligne de crédit de 1 Md US$ tirée, à rembourser en décembre 2026","Capitaux propres consolidés : <span class=n>−16,5 Md R$</span>"]},
  {t:"Pièce 3 · Contexte et note 1 des comptes",l:["Surcapacité chinoise en polyéthylène, polypropylène et PVC : marges écrasées","Provisions liées au sinistre géologique d'Alagoas (Maceió)","Reprise d'impôts différés actifs : plus de la moitié de la perte du T4","Défaut croisé chez Braskem Idesa : dette reclassée à court terme, fonds de roulement négatif"]}],
 m:[
  {t:"Le pupitre de commande",p:"Revue analytique",q:"Écran à 2 chiffres : « De combien de % l'EBITDA récurrent a-t-il fondu en 2025 ? » Arrondi.",c:"Constat : l'EBITDA récurrent de Braskem a fondu d'environ 45 % en un an.",a:"45",len:2,h:"(5,76 − 3,16) ÷ 5,76."},
  {t:"Le conteneur maritime",p:"Comparaison sectorielle",q:"Cadenas à 2 chiffres, tagué « Miroir » : « Combien Braskem perd-elle pour 100 R$ vendus ? » Perte attribuable, arrondie.",c:"Constat : Braskem perd environ 14 R$ pour 100 R$ vendus. La SNEP, elle, en perd 26 pour 100 DH : même direction, en plus fragile.",a:"14",len:2,h:"9,88 ÷ 70,7."},
  {t:"Le synoptique de l'usine",p:"Analyse du levier financier",q:"Mot de passe à 2 chiffres : « Par combien le levier a-t-il été multiplié en un an ? » Le résultat sans la virgule (1,5 → 15).",c:"Constat : le levier de Braskem a doublé en un an (7,42x → 14,74x).",a:"20",len:2,h:"14,74 ÷ 7,42 ≈ 2,0."}],
 risk:[["Surcapacité chinoise en PVC et polyoléfines",1],["Provisions du sinistre géologique d'Alagoas",7],["Défaut croisé et dette reclassée à court terme",3],["Reprise d'impôts différés actifs",8]],
 rc:"Risques inhérents : surcapacité chinoise, passifs environnementaux (Alagoas), liquidité (défaut croisé), estimations comptables (impôts différés). Le miroir : même marché du PVC, même pression des importations que la SNEP.",
 riskH:"Un sinistre géologique, c'est de l'environnemental et du juridique. Des impôts différés, c'est une estimation comptable.",
 cert:{a:1,why:["Le chiffre d'affaires recule de 9 %","Capitaux propres négatifs (−16,5 Md R$), fonds de roulement négatif et ligne de 1 Md US$ à rembourser en décembre 2026","Braskem est cotée à New York","Les marges sont écrasées par la Chine"],w:1,
  no:"Le terminal CAC refuse. Capitaux propres négatifs, fonds de roulement négatif, grosse échéance en décembre 2026 : la continuité d'exploitation doit être signalée.",
  note:"Après la signature, vous comparerez votre avis à celui du vrai commissaire aux comptes de Braskem."},
 T:{intro:"Une sirène au loin. Le centre de contrôle de Braskem, au Brésil, tourne au ralenti. Une coupure a plongé le hangar dans le noir.",
  dark:"Les écrans de contrôle sont éteints, impossible de lire quoi que ce soit.",
  light:"Le projecteur de chantier s'allume dans un claquement. Une lumière crue balaie le hangar.",
  lightAgain:"Le projecteur éclaire déjà tout le hangar.",
  wrong:"Alarme courte. Combinaison refusée.",
  opened:["Le pupitre se déverrouille, les voyants passent au vert.","Le cadenas du conteneur saute. Les portes grincent.","Le synoptique s'allume : ACESSO LIBERADO."],
  after:"La cartographie s'affiche sur le synoptique. Le terminal CAC attend devant le rideau métallique.",
  certBefore:"Terminal CAC : « Travaux non terminés. Aucune cartographie reçue. »",
  certAgain:"L'avis est déjà rendu.",
  exit:"Le rideau métallique reste baissé. Un panneau : « Saída proibida sem parecer do auditor ».",
  done:"Le rideau métallique remonte dans un vacarme de tôle. Votre avis est exactement celui que KPMG a émis sur les comptes 2025 de Braskem (rapport du 26 mars 2026) : opinion non modifiée, avec une incertitude significative liée à la continuité d'exploitation. La SNEP prend la même direction.",
  lines:["Même produit que la SNEP, même tempête. Mais ici, à l'échelle d'un géant.","Une perte peut venir d'éléments sans impact sur le cash, comme des impôts différés. Il faut les isoler.","Quand les capitaux propres deviennent négatifs, la question de la continuité d'exploitation se pose forcément."],
  hints:["Dans un hangar, il faut un projecteur.","Le pupitre parle de l'EBITDA récurrent.","Le conteneur tagué « Miroir » cache la marge nette.","Le synoptique compare le levier de deux années.","","Le terminal CAC est devant le rideau métallique."]},
 objs:{projector:{k:"light"},console:{k:"lock",n:0},container:{k:"lock",n:1},synoptic:{k:"pc",n:2},cac:{k:"cert"},exit:{k:"exit"},
  mirror:{k:"decoy",say:"Dans le miroir, ce n'est pas votre reflet : c'est le logo de la SNEP. Même trajectoire, autre continent."},
  helmet:{k:"decoy",say:"Un casque de chantier marqué « Camaçari ». Rien à l'intérieur, à part un peu de sueur."},
  map:{k:"decoy",say:"Une carte du Brésil. Une punaise rouge plantée sur Maceió, dans l'Alagoas."},
  sacks:{k:"decoy",say:"Des sacs de résine PVC importés, vendus à prix cassé. Exactement ce qui étrangle le marché."}}},

{id:"arkema",name:"Le laboratoire · Arkema",co:"Arkema",flag:"France · matériaux de spécialité",digit:"3",mj:"la responsable sécurité",
 docs:[
  {t:"Pièce 1 · Chiffres clés 2025 (M€)",l:["Ventes : <span class=n>9 068</span> (−5 %)","EBITDA : <span class=n>1 251</span> (−18,3 %), marge 13,8 %","Dette nette et obligations hybrides : <span class=n>3 170</span> (3 241 fin 2024)"]},
  {t:"Pièce 2 · Résultat et trésorerie",l:["Résultat net part du groupe : <span class=n>63 M€</span> (354 M€ en 2024)","Résultat d'exploitation : <span class=n>288 M€</span> (586 M€ en 2024)","Flux de trésorerie récurrent : <span class=n>464 M€</span> (419 M€ en 2024)","Flux de trésorerie libre : <span class=n>390 M€</span>"]},
  {t:"Pièce 3 · Rapport de gestion",l:["Volumes −1,6 % ; effet de change −2,9 % (baisse du dollar)","Cycle bas des acryliques et déclin des réfrigérants d'ancienne génération","Investissements ramenés à 636 M€","Dividende stable à 3,60 € par action"]}],
 m:[
  {t:"Le réfrigérateur à échantillons",p:"Analyse du levier financier",q:"Écran à 2 chiffres : « Combien d'années d'EBITDA pour rembourser la dette ? » Le ratio sans la virgule (3,4 → 34).",c:"Constat : il faudrait environ 2,5 années d'EBITDA pour rembourser la dette nette. Le levier se tend, mais reste supportable.",a:"25",len:2,h:"3 170 ÷ 1 251."},
  {t:"L'armoire de sécurité jaune",p:"Revue analytique",q:"Code à 2 chiffres, pictogramme « chute » : de combien de % le résultat net part du groupe a-t-il plongé ? Arrondi.",c:"Constat : le résultat net part du groupe s'est effondré d'environ 82 % (354 → 63 M€).",a:"82",len:2,h:"(354 − 63) ÷ 354."},
  {t:"Le microscope numérique",p:"Analyse de la trésorerie",q:"Mot de passe à 2 chiffres : « Le résultat plonge, mais le cash ? » De combien de % le flux de trésorerie récurrent a-t-il progressé ? Arrondi.",c:"Constat : le résultat chute, mais le cash récurrent progresse d'environ 11 %. Un bénéfice faible ne veut pas dire un problème de trésorerie.",a:"11",len:2,h:"(464 − 419) ÷ 419."}],
 risk:[["Cycle bas des acryliques",0],["Déclin des réfrigérants d'ancienne génération",4],["Effet de change −2,9 % (baisse du dollar)",5],["Dette nette de 3 170 M€, 2,5 fois l'EBITDA",3]],
 rc:"Risques inhérents : prix (cycle des acryliques), réglementation (réfrigérants), change (dollar), endettement.",
 riskH:"Les réfrigérants reculent sous l'effet de la réglementation. Vendre en dollars expose au change.",
 cert:{a:0,why:["Résultat net en chute de 82 % : il faut refuser","Bénéfice toujours positif, cash en hausse, levier de 2,5x : les comptes donnent une image fidèle","Dette en baisse : désaccord sur les comptes","La baisse des ventes impose une réserve"],w:1,
  no:"Le terminal CAC clignote en rouge. Arkema reste bénéficiaire et son cash progresse : rien ne remet en cause la fidélité de ses comptes ni sa continuité.",note:SIM("Arkema")},
 T:{intro:"Bip… bip… Coupure de courant au labo. Seule une veilleuse orange clignote au-dessus de la hotte.",
  dark:"Sans éclairage, impossible de déchiffrer quoi que ce soit. Le labo est toujours en coupure.",
  light:"Vous relevez le disjoncteur. Les néons grésillent, puis inondent le labo d'une lumière blanche.",
  lightAgain:"Le disjoncteur est déjà relevé. Les néons bourdonnent.",
  wrong:"Bip d'erreur. Accès refusé.",
  opened:["Le réfrigérateur se déverrouille dans un souffle de froid.","Les portes jaunes s'ouvrent sur des rangées de bidons.","Le microscope émet un bip : analyse autorisée."],
  after:"Analyse terminée. Le résultat a été transmis au terminal CAC, devant le sas.",
  certBefore:"Le terminal CAC clignote : « Aucune analyse reçue. Terminez vos travaux. »",
  certAgain:"Le terminal CAC est déjà au vert.",
  exit:"Le sas reste scellé. Personne ne quitte un labo sans protocole… ni un audit sans opinion.",
  done:"Le sas siffle, les portes de verre coulissent. Protocole validé.",
  lines:["Le résultat s'effondre de 82 %… mais le cash monte. Il faut regarder les deux.","Un bénéfice faible n'est pas une anomalie comptable : c'est une information.","Une opinion modifiée doit reposer sur un vrai problème, pas sur une impression."],
  hints:["Un labo sans courant se rallume au tableau électrique.","Le froid conserve les échantillons… et un ratio dette / EBITDA.","Le jaune signale ce qui est dangereux. Ici, c'est le résultat.","Le microscope voit le cash que le résultat cache.","","Le terminal CAC attend devant le sas."]},
 objs:{breaker:{k:"light"},fridge:{k:"lock",n:0},cabinet:{k:"lock",n:1},scope:{k:"pc",n:2},cac:{k:"cert"},exit:{k:"exit"},
  notebook:{k:"decoy",say:"Le cahier de labo de Claire : des formules de polymères, et un dessin de chat dans la marge."},
  flasks:{k:"decoy",say:"Un liquide fluo fait des bulles inquiétantes. Vous n'y touchez pas."},ext:{k:"decoy",say:"Extincteur contrôlé en mars. Rien de caché derrière."},poster:{k:"decoy",say:"« Port des lunettes obligatoire ». ISLAM fait semblant de ne pas avoir lu."},drum:{k:"decoy",say:"Fût de déchets chimiques. Mieux vaut ne pas fouiller là-dedans."}}},

{id:"dow",name:"La salle des marchés · Dow",co:"Dow Inc.",flag:"États-Unis · géant de la chimie",digit:"9",mj:"le chef de salle",
 docs:[
  {t:"Pièce 1 · Exercice 2025 (Md$)",l:["Ventes nettes : <span class=n>40,0</span> (43,0 en 2024)","Résultat net GAAP : <span class=n>−2,4</span> (+1,2 en 2024)","EBIT opérationnel : <span class=n>0,4</span> (2,6 en 2024)"]},
  {t:"Pièce 2 · Trésorerie et actionnaires",l:["Flux de trésorerie d'exploitation : <span class=n>1,1 Md$</span> (2,9 Md$ en 2024)","Dividendes versés : <span class=n>1,5 Md$</span>"]},
  {t:"Pièce 3 · Quatrième trimestre et annonces",l:["Perte nette du T4 : <span class=n>1,5 Md$</span>","Prix locaux : <span class=n>−8 %</span> sur un an","Environ 4 500 suppressions de postes (13 % des effectifs)","Programme « Transform to Outperform » : au moins 2 Md$ de gains d'EBITDA visés"]}],
 m:[
  {t:"L'attaché-case du trader",p:"Politique de distribution",q:"Serrure à 3 chiffres. Sur la poignée : « Ce qu'on verse, pour 100 $ de cash produit ». Dividendes en % du cash d'exploitation 2025, arrondi.",c:"Constat : Dow a versé en dividendes environ 136 % du cash généré par son exploitation. Elle distribue plus qu'elle ne produit.",a:"136",len:3,h:"1,5 ÷ 1,1."},
  {t:"Le casier du risk manager",p:"Revue analytique",q:"Cadenas à 2 chiffres : « De combien de % l'EBIT opérationnel a-t-il fondu ? » Arrondi.",c:"Constat : l'EBIT opérationnel a fondu d'environ 85 % (2,6 → 0,4 Md$).",a:"85",len:2,h:"(2,6 − 0,4) ÷ 2,6."},
  {t:"Le mur d'écrans",p:"Analyse de la trésorerie",q:"Mot de passe à 2 chiffres : « Le cash d'exploitation a baissé de combien de % ? » Arrondi.",c:"Constat : le cash d'exploitation a chuté d'environ 62 % (2,9 → 1,1 Md$).",a:"62",len:2,h:"(2,9 − 1,1) ÷ 2,9."}],
 risk:[["Prix locaux en baisse de 8 %",0],["Suppression d'environ 4 500 postes",2],["Dividendes supérieurs au cash d'exploitation",3]],
 rc:"Risques inhérents : prix (−8 %), restructuration (4 500 postes), liquidité (dividendes supérieurs au cash).",
 riskH:"Une restructuration, c'est de l'opérationnel. Verser plus que le cash produit pèse sur la liquidité.",
 cert:{a:0,why:["Perte de 2,4 Md$ : il faut refuser","Perte fidèlement comptabilisée, cash d'exploitation toujours positif : les comptes donnent une image fidèle","Dividendes trop élevés : désaccord sur les comptes","Les suppressions de postes imposent une réserve"],w:1,
  no:"Le terminal CAC reste au rouge. Une perte, même lourde, n'est pas une erreur comptable. Dow génère encore du cash : ses comptes peuvent être fidèles.",note:SIM("Dow")},
 T:{intro:"23 h passées. La salle des marchés est en veille, seule la skyline éclaire le plateau.",
  dark:"Dans cette pénombre bleutée, les chiffres se brouillent. Il faut un peu de lumière.",
  light:"Clic. La lampe de bureau s'allume et les écrans sortent de veille, un par un.",
  lightAgain:"La lampe est allumée. Dehors, les gratte-ciel clignotent.",
  wrong:"Buzz. Code rejeté.",
  opened:["Les fermoirs de l'attaché-case claquent.","Le casier s'ouvre dans un grincement métallique.","Les trois écrans affichent : ACCESS GRANTED."],
  after:"Le rapport s'affiche sur les trois écrans. Le terminal CAC attend devant l'ascenseur.",
  certBefore:"Terminal CAC : « Accès refusé. Travaux d'audit non terminés. »",
  certAgain:"L'avis est déjà rendu.",
  exit:"Les portes de l'ascenseur restent closes. Ding… puis rien.",
  done:"Ding ! Les portes de l'ascenseur s'ouvrent. Direction le sous-sol.",
  lines:["Une perte de 2,4 milliards… et pourtant 1,5 milliard de dividendes.","Verser plus que le cash produit, c'est puiser dans les réserves ou s'endetter.","Une perte n'empêche pas de certifier : ce qui compte, c'est que les comptes la montrent fidèlement."],
  hints:["Une petite lampe suffit à réveiller la salle.","L'attaché-case compare les dividendes au cash.","Le risk manager mesure la chute de l'EBIT.","Les écrans veulent la baisse du cash, en %.","","Le terminal CAC est posté devant l'ascenseur."]},
 objs:{lamp:{k:"light"},case:{k:"lock",n:0},locker:{k:"lock",n:1},screens:{k:"pc",n:2},cac:{k:"cert"},exit:{k:"exit"},
  mug:{k:"decoy",say:"Le mug « World's Best Trader ». Le café a un goût de nuit blanche."},
  water:{k:"decoy",say:"Glou glou. De l'eau fraîche, rien d'autre."},clock:{k:"decoy",say:"NEW YORK 17:23 · CASABLANCA 22:23. Le marché est fermé depuis longtemps."},plant:{k:"decoy",say:"Une plante en plastique. Même elle a l'air stressée."},phone:{k:"decoy",say:"Messagerie : « Vous n'avez aucun nouveau message ». Ambiance."}}}
];
const FINAL={code:"7539",plan:[
  {co:"SNEP",o:["Rémunération des dirigeants","Continuité d'exploitation et financement de la dette","Inventaire des fournitures de bureau"],a:1},
  {co:"Braskem",o:["Politique de mécénat","Inventaire des casques de chantier","Continuité d'exploitation, défaut croisé et capitaux propres négatifs"],a:2},
  {co:"Arkema",o:["Effets de la réglementation sur les réfrigérants et cycle des acryliques","Comptabilisation des dons associatifs","Contrôle des notes de frais"],a:0},
  {co:"Dow",o:["Organisation du séminaire annuel","Soutenabilité du dividende face au cash d'exploitation","Parc automobile de la direction"],a:1}]};
const RECAP=[
 ["SNEP","Concurrence des importations, prix du PVC, fiabilisation industrielle, liquidité","Marge nette ≈ −26 % ; dette ≈ 110 % du CA ; amélioration réelle de l'exploitation ≈ 50 MMAD","Sans réserve, avec observation sur la continuité d'exploitation (simulée)"],
 ["Braskem","Surcapacité chinoise, Alagoas, défaut croisé, impôts différés","EBITDA −45 % ; marge nette ≈ −14 % ; levier ×2 (14,74x)","Sans réserve, avec incertitude significative sur la continuité (avis réel de KPMG)"],
 ["Arkema","Prix (acryliques), réglementation (réfrigérants), change, endettement","Levier ≈ 2,5x ; résultat net −82 % ; cash récurrent +11 %","Sans réserve (simulée)"],
 ["Dow","Prix, restructuration, liquidité","Dividendes ≈ 136 % du cash d'exploitation ; EBIT −85 % ; cash −62 %","Sans réserve (simulée)"]];

/* =============== MOTEUR =============== */
let S={dur:2700,left:2700,run:false,room:-1,st:{},hints:0,errors:0,sound:true,vault:false};
const $=s=>document.querySelector(s),app=$("#app");
const fmt=s=>{s=Math.max(0,s);return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
const R=()=>S.st[S.room];
let ac,hum;
function audio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();return ac}catch(e){return null}}
function beep(f,d,t){if(!S.sound)return;const a=audio();if(!a)return;try{const o=a.createOscillator(),g=a.createGain();o.type=t||"square";o.frequency.value=f;g.gain.value=.06;o.connect(g);g.connect(a.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d);o.stop(a.currentTime+d)}catch(e){}}
function ambient(on,f){const a=audio();if(!a)return;try{if(hum){hum.o.stop();hum=null}if(on&&S.sound){const o=a.createOscillator(),g=a.createGain();o.type="sawtooth";o.frequency.value=f||55;g.gain.value=.01;o.connect(g);g.connect(a.destination);o.start();hum={o,g}}}catch(e){}}
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),2600)}
function draw(){const c=$("#clock");c.textContent=fmt(S.left);c.classList.toggle("low",S.left<=300&&S.run);$("#pause").textContent=S.run?"Pause":"Reprendre"}
function penal(s,m){S.left=Math.max(0,S.left-s);draw();toast(m)}
function alarm(){S.errors++;beep(110,.45,"sawtooth");const st=$(".stage");if(st){st.classList.remove("alarm");void st.offsetWidth;st.classList.add("alarm")}}
function shake(){const b=$("#sheet");b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake")}
function openModal(h){$("#sheet").innerHTML=h;$("#modal").classList.add("on");const f=$("#sheet").querySelector("select,button");if(f)f.focus()}
function closeModal(){$("#modal").classList.remove("on")}
$("#modal").onclick=e=>{if(e.target.id==="modal")closeModal()};
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
function fade(txt,cb){const f=$("#fade");f.innerHTML=txt;f.classList.add("on");setTimeout(()=>{cb();setTimeout(()=>f.classList.remove("on"),300)},1400)}
const act=(el,fn)=>{if(!el)return;el.onclick=fn;el.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();fn()}}};

/* ---------- ISLAM, l'auditrice ---------- */
function auditrice(x,y,cls,s){
 const hc="#7a4a2a",hl="#9a6238",sk="#f7dfcf";
 const back=[[-30,-262,15],[-34,-240,15],[-32,-218,14],[-24,-200,13],[30,-262,15],[34,-240,15],[32,-218,14],[24,-200,13],[-18,-284,14],[0,-290,15],[18,-284,14],[-36,-198,11],[36,-198,11]];
 const front=[[-20,-272,9],[-6,-278,9],[8,-277,9],[21,-270,9],[-27,-258,8],[27,-258,8]];
 return `<g transform="translate(${x},${y}) scale(${s||1})"><g class="${cls}">
  <ellipse cx="0" cy="2" rx="46" ry="8" fill="#000" opacity=".4"/>
  <rect class="legL" x="-20" y="-110" width="16" height="106" rx="6" fill="${sk}"/><rect class="legR" x="4" y="-110" width="16" height="106" rx="6" fill="${sk}"/>
  <path d="M-26 -6 h20 v6 h-22z M6 -6 h20 v6 h-22z" fill="#1b1b1f"/>
  <g class="body">
   <g class="curls">${back.map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${hc}"/>`).join("")}${back.slice(0,6).map(c=>`<circle cx="${c[0]+3}" cy="${c[1]-3}" r="${c[2]*.45}" fill="${hl}"/>`).join("")}</g>
   <path d="M-34 -150 h68 l8 46 h-84z" fill="#26283a"/>
   <rect x="-50" y="-206" width="16" height="88" rx="8" fill="#2d2f44"/><circle cx="-42" cy="-116" r="9" fill="${sk}"/>
   <rect x="-37" y="-212" width="74" height="70" rx="20" fill="#2d2f44"/>
   <path d="M-11 -212 l11 18 l11 -18z" fill="#fbf7f0"/><path d="M0 -206 L18 -184" stroke="#ff8fb1" stroke-width="2"/><rect x="10" y="-186" width="17" height="23" rx="3" fill="#ff8fb1"/><text x="18.5" y="-171" text-anchor="middle" font-size="7" fill="#2d2f44" font-family="sans-serif" font-weight="700">FX5</text>
   <rect x="-7" y="-224" width="14" height="14" fill="${sk}"/>
   <g class="armR"><rect x="34" y="-206" width="16" height="88" rx="8" fill="#2d2f44"/><circle cx="42" cy="-116" r="9" fill="${sk}"/><circle cx="50" cy="-136" r="13" fill="#bfe3ff44" stroke="#c9a227" stroke-width="4"/><path d="M43 -125 l-7 12" stroke="#5a3a1a" stroke-width="5" stroke-linecap="round"/></g>
   <g class="head"><circle cx="0" cy="-248" r="25" fill="${sk}"/>
    <circle cx="-15" cy="-238" r="5" fill="#f2a7a0" opacity=".55"/><circle cx="15" cy="-238" r="5" fill="#f2a7a0" opacity=".55"/>
    <g class="eyes"><ellipse cx="-9" cy="-249" rx="3" ry="4" fill="#3b2a1e"/><ellipse cx="9" cy="-249" rx="3" ry="4" fill="#3b2a1e"/></g>
    <path d="M-14 -257 q5 -3 9 0 M5 -257 q5 -3 9 0" stroke="#5a3a22" stroke-width="2" fill="none"/>
    <path class="mouth" d="M-7 -236 q7 6 14 0" stroke="#b5485a" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${front.map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${hc}"/>`).join("")}${front.map(c=>`<circle cx="${c[0]+2}" cy="${c[1]-2}" r="3" fill="${hl}"/>`).join("")}
   </g>
  </g></g></g>`;
}
const tag=(x,y,n)=>`<g transform="translate(${x},${y})"><rect x="-4" y="-2" width="${n*13+8}" height="20" rx="4" fill="#111"/>${Array.from({length:n},(_,k)=>`<rect x="${k*13}" y="2" width="10" height="12" rx="2" fill="#333" stroke="#777"/>`).join("")}</g>`;
const H=(id,inner,cls)=>`<g class="hot${cls?" "+cls:""}" id="${id}" tabindex="0" role="button" aria-label="${id}">${inner}</g>`;
const cacT=(x,y,st)=>H("cac",`<rect x="${x+18}" y="${y+60}" width="14" height="${110}" fill="#3b4048"/><rect x="${x}" y="${y+166}" width="50" height="10" rx="3" fill="#2a2e33"/><rect x="${x-6}" y="${y}" width="62" height="66" rx="6" fill="#2a2e33" stroke="${st.cert?"#5fd18b":"#ff8fb1"}" stroke-width="3"/><rect x="${x+2}" y="${y+8}" width="46" height="26" rx="2" fill="${st.cert?"#1d4d32":st.risk?"#123a3a":"#111"}"/><text x="${x+25}" y="${y+27}" text-anchor="middle" fill="${st.cert?"#5fd18b":"#ff8fb1"}" ${F} font-size="16">CAC</text><circle class="${st.cert?"":"led"}" cx="${x+25}" cy="${y+50}" r="7" fill="${st.cert?"#5fd18b":"#e5322d"}"/>`);
const paper=(x,y,w)=>`<rect x="${x}" y="${y}" width="${w||40}" height="8" fill="#efe7d4"/>`;

/* ---------- Salle 1 : bureau du DAF, SNEP ---------- */
function sceneSNEP(st){
 return `<polygon points="0,0 1000,0 820,60 180,60" fill="#1d2622"/>
 <polygon points="0,0 180,60 180,420 0,600" fill="#2c4740"/><polygon points="1000,0 820,60 820,420 1000,600" fill="#2c4740"/>
 <rect x="180" y="60" width="640" height="360" fill="#3a5a51"/>
 <path d="M180 330 H820 V356 H180z" fill="#eef3ee"/>${Array.from({length:27},(_,k)=>`<path d="M${192+k*24} 343 l10 -10 l10 10 l-10 10z" fill="#1f7a5c"/><circle cx="${202+k*24}" cy="343" r="3" fill="#2a5aa8"/>`).join("")}
 <polygon points="0,600 180,420 820,420 1000,600" fill="#5a3f2c"/>${Array.from({length:8},(_,k)=>`<line x1="${180+k*91}" y1="420" x2="${k*143}" y2="600" stroke="#00000030"/>`).join("")}
 ${H("rug",`<polygon points="260,548 740,548 680,470 320,470" fill="#9b2d24"/><polygon points="290,540 710,540 664,478 336,478" fill="none" stroke="#e8c27a" stroke-width="4"/>${[0,1,2].map(k=>`<path d="M${430+k*70} 512 l18 -14 l18 14 l-18 14z" fill="#e8c27a"/>`).join("")}`)}
 ${H("curtain",`<rect x="216" y="96" width="168" height="168" fill="#f6b66a"/><rect x="236" y="170" width="20" height="94" fill="#6a5148"/><rect x="280" y="150" width="26" height="114" fill="#5a443d"/><rect x="330" y="186" width="30" height="78" fill="#6a5148"/><circle cx="293" cy="140" r="9" fill="#fff8"/>
  <rect x="210" y="90" width="180" height="8" fill="#5b3e24"/>
  <rect class="curtain" x="216" y="98" width="${st.light?18:86}" height="170" fill="#7d1f2a"/><rect class="curtain" x="${st.light?366:298}" y="98" width="${st.light?18:86}" height="170" fill="#7d1f2a"/>`)}
 ${H("painting",`<rect x="452" y="112" width="104" height="84" rx="3" fill="#6c757d" stroke="#3d4349" stroke-width="4"/><circle cx="504" cy="154" r="16" fill="#2a2f34" stroke="#aab" stroke-width="3"/>${tag(474,170,3)}
  ${st.m[1]?`<rect x="456" y="116" width="96" height="76" fill="#15191c"/>`:""}
  <g class="swing" ${st.reveal?'style="transform:rotate(18deg) translate(46px,8px)"':""}><rect x="440" y="104" width="130" height="100" rx="3" fill="#c9a227"/><rect x="448" y="112" width="114" height="84" fill="#e9b872"/><rect x="460" y="150" width="26" height="46" fill="#6a5148"/><rect x="500" y="134" width="22" height="62" fill="#5a443d"/><path d="M448 196 h114" stroke="#3a5a51" stroke-width="10"/></g>`,st.reveal?"moved":"")}
 <rect x="408" y="232" width="190" height="34" rx="5" fill="#16302a"/><text x="503" y="255" text-anchor="middle" fill="#d9f24a" ${F} font-size="17">SNEP · DIRECTION FINANCIÈRE</text>
 ${H("exit",`<rect x="664" y="164" width="136" height="256" fill="#1a1a1a"/><rect x="672" y="172" width="120" height="248" fill="#fff6c8" opacity=".6"/><g class="panel"><path d="M672 420 V214 a60 42 0 0 1 120 0 V420z" fill="#7a4e2d"/><path d="M686 404 V222 a46 32 0 0 1 92 0 V404z" fill="none" stroke="#c9a227" stroke-width="3"/><circle cx="778" cy="310" r="6" fill="#c9a227"/><rect x="706" y="260" width="52" height="16" rx="2" fill="#c9a227"/></g>`,st.cert?"door open":"door")}
 ${cacT(706,300,st)}
 ${H("shelf",`<polygon points="842,110 968,70 968,420 842,400" fill="#4a3424"/>${[0,1,2,3].map(k=>`<polygon points="846,${180+k*60} 964,${150+k*66} 964,${156+k*66} 846,${186+k*60}" fill="#2e2016"/>${[0,1,2,3,4].map(j=>`<rect x="${852+j*20}" y="${150+k*60-j*5}" width="14" height="30" fill="${["#9b2d24","#1f7a5c","#c9a227","#2a5aa8","#e8e2d0"][(j+k)%5]}"/>`).join("")}`).join("")}`)}
 ${H("ficus",`<path d="M890 560 l-8 -50 h56 l-8 50z" fill="#b5651d"/><circle cx="910" cy="470" r="26" fill="#2f7a3a"/><circle cx="888" cy="444" r="20" fill="#3a8c45"/><circle cx="930" cy="440" r="22" fill="#2f7a3a"/><circle cx="910" cy="414" r="18" fill="#3a8c45"/>`)}
 <polygon points="320,430 680,430 712,470 288,470" fill="#6b4a32"/><rect x="288" y="470" width="424" height="78" fill="#57391f"/>
 ${H("drawer",`<rect x="440" y="484" width="120" height="44" rx="3" fill="#6b4a32" stroke="#3b2717" stroke-width="2"/><rect x="488" y="500" width="24" height="6" rx="2" fill="#c9a227"/>${st.m[0]?`<g class="drawer" style="transform:translate(0,14px)"><rect x="436" y="492" width="128" height="44" fill="#7a5638"/></g>`:tag(470,510,2)}`,st.m[0]?"open":"")}
 ${H("teapot",`<ellipse cx="368" cy="432" rx="40" ry="8" fill="#c9cdd2"/><path d="M350 430 q0 -26 18 -26 q18 0 18 26z" fill="#d7dade"/><path d="M386 418 q14 -4 18 -14" stroke="#d7dade" stroke-width="4" fill="none"/><circle cx="368" cy="402" r="4" fill="#d7dade"/><rect x="336" y="420" width="8" height="12" fill="#e8f3ff88" stroke="#c9a227"/><rect x="392" y="420" width="8" height="12" fill="#e8f3ff88" stroke="#c9a227"/>`)}
 ${H("parapheur",`<rect x="468" y="420" width="70" height="14" rx="2" fill="${st.cert?"#2f9e5b":"#b3202a"}"/><rect x="474" y="424" width="58" height="4" fill="#0003"/>`)}
 ${H("laptop",st.m[2]?`<polygon points="574,432 664,432 672,442 566,442" fill="#3b4048"/><rect x="582" y="372" width="76" height="60" rx="3" fill="#111"/><rect x="586" y="376" width="68" height="52" fill="${st.risk?"#1d4d32":"#123a2c"}"/><text x="620" y="406" text-anchor="middle" fill="#5fd18b" ${F} font-size="11">${st.risk?"RAPPORT OK":"RISQUES ?"}</text>`:`<polygon points="574,428 664,428 672,442 566,442" fill="#3b4048"/><rect x="586" y="430" width="64" height="4" fill="#5c636b"/>${tag(596,410,3)}`)}
 ${H("bin",`<path d="M222 572 l-6 -52 h44 l-6 52z" fill="#3b3b3b"/><circle cx="232" cy="518" r="8" fill="#efe7d4"/><circle cx="246" cy="514" r="7" fill="#e5ddc8"/>`)}`;
}
/* ---------- Salle 2 : centre de contrôle Braskem ---------- */
function sceneBraskem(st){
 const lit=st.light;
 return `<polygon points="0,0 1000,0 820,60 180,60" fill="#1e2226"/>
 <polygon points="0,0 180,60 180,420 0,600" fill="#3d464e"/><polygon points="1000,0 820,60 820,420 1000,600" fill="#3d464e"/>
 <rect x="180" y="60" width="640" height="360" fill="#56616b"/>${Array.from({length:32},(_,k)=>`<rect x="${180+k*20}" y="60" width="10" height="360" fill="#ffffff08"/>`).join("")}
 ${[0,1,2].map(k=>`<g transform="translate(${290+k*210},70)"><rect x="-30" y="0" width="60" height="10" fill="#2a2e33"/><rect x="-26" y="10" width="52" height="5" fill="${lit?"#fff6c8":"#444"}"/></g>`).join("")}
 <polygon points="0,600 180,420 820,420 1000,600" fill="#7b7f84"/><polygon points="300,600 390,420 410,420 330,600" fill="#f2c230" opacity=".8"/><polygon points="670,600 610,420 630,420 700,600" fill="#f2c230" opacity=".8"/>
 <rect x="190" y="68" width="170" height="26" fill="#009c3b"/><text x="275" y="87" text-anchor="middle" fill="#ffdf00" ${F} font-size="16">BRASKEM · CAMAÇARI</text>
 ${H("map",`<rect x="390" y="76" width="96" height="70" fill="#e8e2d0" stroke="#5b3e24" stroke-width="3"/><path d="M420 90 q24 -6 40 6 q12 16 4 30 q-10 14 -24 14 q-14 -4 -20 -20 q-6 -14 0 -30z" fill="#3a8c45"/><circle cx="458" cy="112" r="4" fill="#d1201b"/>`)}
 ${H("synoptic",`<rect x="500" y="88" width="150" height="104" rx="5" fill="#0a0c10" stroke="#3b4048" stroke-width="5"/><rect x="508" y="96" width="134" height="88" fill="${!lit?"#050607":st.m[2]?(st.risk?"#1d4d32":"#0f2a1a"):"#0c1410"}"/>${lit?(st.m[2]?`<text x="575" y="146" text-anchor="middle" fill="#5fd18b" ${F} font-size="14">${st.risk?"CARTOGRAPHIE OK":"ACESSO LIBERADO"}</text>`:`<path d="M516 170 h30 v-30 h40 v20 h50" stroke="#5fd18b" stroke-width="3" fill="none"/><circle cx="546" cy="140" r="6" fill="#e5322d"/><circle cx="586" cy="160" r="6" fill="#f2c230"/>${tag(556,108,2)}`):""}`)}
 ${H("exit",`<rect x="664" y="168" width="136" height="252" fill="#111"/><rect x="672" y="176" width="120" height="244" fill="#fff6c8" opacity=".55"/><g style="transition:transform 1.4s;transform:translateY(${st.cert?-200:0}px)"><rect x="672" y="176" width="120" height="244" fill="#8a949d"/>${Array.from({length:16},(_,k)=>`<rect x="672" y="${180+k*15}" width="120" height="3" fill="#5e666d"/>`).join("")}</g><rect x="660" y="160" width="144" height="16" fill="#2a2e33"/><text x="732" y="152" text-anchor="middle" fill="#f2c230" ${F} font-size="15">SAÍDA</text>`)}
 ${cacT(706,300,st)}
 ${H("helmet",`<polygon points="40,186 110,170 110,182 40,198" fill="#2a2e33"/><path d="M58 196 q0 -30 30 -32 q30 2 30 30z" fill="#f2c230" transform="translate(-10,-6)"/><rect x="44" y="188" width="70" height="7" rx="3" fill="#dca614" transform="translate(-6,-4)"/>`)}
 ${H("mirror",`<polygon points="852,120 940,92 940,300 852,312" fill="#c9d6df" stroke="#c9a227" stroke-width="5"/><polygon points="866,134 926,114 926,288 866,298" fill="#9fb4c4"/><text x="896" y="214" text-anchor="middle" fill="#d9f24a" ${F} font-size="13" opacity=".7">SNEP</text>`)}
 ${H("container",`<polygon points="196,262 352,254 352,452 196,462" fill="#d9661f"/>${Array.from({length:9},(_,k)=>`<line x1="${206+k*17}" y1="${262-k*.9}" x2="${206+k*17}" y2="${461-k}" stroke="#a84a12" stroke-width="4"/>`).join("")}<text x="274" y="290" text-anchor="middle" fill="#fff" ${F} font-size="18" opacity=".85">MIRROR · MIROIR</text>${st.m[1]?`<polygon points="196,262 150,280 150,470 196,462" fill="#e5772f"/><polygon points="200,268 348,260 348,448 200,456" fill="#2a1a10"/>${[0,1,2].map(k=>`<rect x="${214+k*42}" y="${380}" width="34" height="60" fill="#e8e2d0"/>`).join("")}`:`<rect x="268" y="350" width="10" height="70" fill="#7a3a10"/>${tag(250,330,2)}`}`,st.m[1]?"open":"")}
 ${H("projector",`<rect x="50" y="380" width="120" height="190" fill="#000" fill-opacity="0"/><path d="M110 560 l-40 0 M110 560 l40 0 M110 560 v-130" stroke="#2a2e33" stroke-width="6"/><rect x="80" y="388" width="62" height="44" rx="5" fill="#2a2e33"/><rect x="88" y="394" width="46" height="32" rx="3" fill="${lit?"#fff6c8":"#555"}"/>${lit?`<polygon points="142,394 260,360 260,460 142,426" fill="#fff6c822"/>`:""}`)}
 <polygon points="310,452 520,452 540,476 290,476" fill="#3b4048"/><rect x="290" y="476" width="250" height="70" fill="#2a2e33"/>
 ${H("console",`<rect x="320" y="456" width="190" height="16" rx="2" fill="#1d2126"/>${Array.from({length:8},(_,k)=>`<circle cx="${334+k*22}" cy="464" r="4" fill="${st.m[0]?"#5fd18b":k%3?"#e5322d":"#f2c230"}"/>`).join("")}<rect x="370" y="488" width="90" height="40" rx="3" fill="#15181b"/>${st.m[0]?`<text x="415" y="513" text-anchor="middle" fill="#5fd18b" ${F} font-size="12">DÉVERROUILLÉ</text>`:tag(398,500,2)}`)}
 ${H("sacks",`${[[830,512],[880,512],[930,512],[855,486],[905,486]].map(p=>`<rect x="${p[0]}" y="${p[1]}" width="48" height="28" rx="8" fill="#e8e2d0" stroke="#b8b0a0"/>`).join("")}<rect x="826" y="540" width="156" height="14" fill="#8a5a2b"/><text x="904" y="530" text-anchor="middle" fill="#9b2d24" ${F} font-size="10">PVC · IMPORT</text>`)}`;
}
/* ---------- Salle 3 : laboratoire Arkema ---------- */
function sceneArkema(st){
 return `<polygon points="0,0 1000,0 930,60 320,60" fill="#151b28"/>
 <polygon points="0,0 320,60 320,400 0,600" fill="#2a3448"/><polygon points="1000,0 930,60 930,400 1000,600" fill="#232c3e"/>
 <rect x="320" y="60" width="610" height="340" fill="#34425c"/>
 ${Array.from({length:4},(_,k)=>`<rect x="${380+k*140}" y="70" width="80" height="8" rx="3" fill="${st.light?"#f4fbff":"#555"}"/>`).join("")}
 <polygon points="0,600 320,400 930,400 1000,600" fill="#dfe5ea"/>${Array.from({length:9},(_,k)=>`<line x1="${320+k*76}" y1="400" x2="${k*125}" y2="600" stroke="#0000001a"/>`).join("")}<line x1="160" y1="500" x2="965" y2="500" stroke="#0000001a"/>
 <g><rect x="770" y="90" width="120" height="40" rx="4" fill="#1b2232"/><circle class="led" cx="784" cy="110" r="5" fill="#ff9b2f"/><text x="836" y="116" text-anchor="middle" fill="#7fe3dc" ${F} font-size="15">HOTTE 3</text></g>
 <rect x="560" y="210" width="170" height="30" rx="5" fill="#1b2232"/><text x="645" y="231" text-anchor="middle" fill="#7fe3dc" ${F} font-size="16">ARKEMA · R&amp;D</text>
 ${H("breaker",`<polygon points="70,170 130,160 130,262 70,276" fill="#9aa3ab" stroke="#5a6168" stroke-width="3"/><rect x="88" y="196" width="22" height="44" rx="3" fill="#2a2e33"/><rect class="lever" x="92" y="${st.light?200:222}" width="14" height="14" rx="2" fill="${st.light?"#5fd18b":"#e5322d"}"/><path d="M84 182 l8 -8 l8 8z" fill="#f2c230"/>`)}
 ${H("poster",`<rect x="350" y="96" width="80" height="96" fill="#fff"/><rect x="350" y="96" width="80" height="22" fill="#1f5fbf"/><circle cx="390" cy="150" r="16" fill="none" stroke="#1f5fbf" stroke-width="5"/><text x="390" y="183" text-anchor="middle" fill="#1f5fbf" ${F} font-size="10">LUNETTES</text>`)}
 ${H("fridge",`<rect x="460" y="180" width="94" height="220" rx="5" fill="#eef2f5" stroke="#9aa3ab" stroke-width="3"/><rect x="470" y="192" width="74" height="196" fill="#cfe4f2"/>${[0,1,2].map(k=>`<rect x="474" y="${230+k*52}" width="66" height="4" fill="#9aa3ab"/>${[0,1,2,3].map(j=>`<rect x="${478+j*15}" y="${210+k*52}" width="9" height="20" fill="${["#3fd0c9","#ff8fb1","#d9f24a","#7aa7ff"][(j+k)%4]}"/>`).join("")}`).join("")}${st.m[0]?`<polygon points="460,180 420,196 420,390 460,400" fill="#eef2f5" stroke="#9aa3ab" stroke-width="3"/>`:tag(486,360,2)}`,st.m[0]?"open":"")}
 ${H("cabinet",`<rect x="580" y="262" width="96" height="138" rx="4" fill="#f2c230" stroke="#9c7a10" stroke-width="3"/><path d="M628 262 v138" stroke="#9c7a10" stroke-width="3"/><path d="M628 300 l18 18 l-18 18 l-18 -18z" fill="#fff" stroke="#e5322d" stroke-width="3"/><text x="628" y="324" text-anchor="middle" font-size="16" font-weight="700" fill="#111">!</text>${st.m[1]?`<rect x="584" y="266" width="88" height="130" fill="#3a3220"/>${[0,1].map(k=>`<rect x="${592+k*40}" y="${330}" width="30" height="60" rx="4" fill="#2a5aa8"/>`).join("")}`:tag(606,372,2)}`,st.m[1]?"open":"")}
 ${H("exit",`<rect x="740" y="150" width="160" height="250" fill="#111"/><rect x="748" y="158" width="144" height="242" fill="#d9fff5" opacity=".55"/><g class="sasL"><rect x="748" y="158" width="72" height="242" fill="#a8d8ea66" stroke="#cfe" stroke-width="2"/></g><g class="sasR"><rect x="820" y="158" width="72" height="242" fill="#a8d8ea66" stroke="#cfe" stroke-width="2"/></g>${Array.from({length:8},(_,k)=>`<rect x="${740+k*20}" y="140" width="10" height="10" fill="${k%2?"#111":"#f2c230"}"/>`).join("")}<text x="820" y="132" text-anchor="middle" fill="#f2c230" ${F} font-size="15">SAS DE SORTIE</text>`,st.cert?"open":"")}
 ${cacT(758,240,st)}
 ${H("ext",`<rect x="334" y="336" width="22" height="58" rx="8" fill="#d1201b"/><rect x="338" y="326" width="14" height="12" fill="#333"/><path d="M352 332 q14 4 10 20" stroke="#333" stroke-width="3" fill="none"/>`)}
 <polygon points="120,440 560,440 600,470 80,470" fill="#cfd6dd"/><rect x="80" y="470" width="520" height="70" fill="#5b6672"/><rect x="100" y="480" width="480" height="4" fill="#0002"/>
 ${H("flasks",[0,1,2,3].map(k=>`<g transform="translate(${140+k*34},0)"><path d="M0 440 l8 -26 v-12 h10 v12 l8 26z" fill="#ffffff44" stroke="#cfd6dd" stroke-width="2"/><path d="M3 438 l5 -14 h10 l5 14z" fill="${["#3fd0c9","#d9f24a","#ff8fb1","#7aa7ff"][k]}"/><circle class="bub" style="animation-delay:-${k*.7}s" cx="13" cy="420" r="3" fill="#fff9"/></g>`).join(""))}
 ${H("notebook",`<polygon points="300,438 362,438 368,446 296,446" fill="#1f5fbf"/><polygon points="304,434 360,434 364,440 300,440" fill="#f4f4f0"/>`)}
 ${H("scope",`<rect x="420" y="430" width="70" height="10" rx="3" fill="#2a2e33"/><path d="M440 430 v-50 l20 -20" stroke="#2a2e33" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="456" y="352" width="12" height="30" rx="3" fill="#596470" transform="rotate(35 462 367)"/><rect x="490" y="360" width="76" height="56" rx="4" fill="#0a0c10" stroke="#3b4048" stroke-width="4"/><rect x="496" y="366" width="64" height="44" fill="${st.m[2]?(st.risk?"#1d4d32":"#10283c"):"#050607"}"/>${st.m[2]?`<text x="528" y="392" text-anchor="middle" fill="#5fd18b" ${F} font-size="10">${st.risk?"TRANSMIS":"RISQUES ?"}</text>`:tag(508,380,3)}`)}
 ${H("drum",`<rect x="640" y="478" width="56" height="78" rx="6" fill="#f2c230"/><rect x="640" y="496" width="56" height="5" fill="#9c7a10"/><rect x="640" y="530" width="56" height="5" fill="#9c7a10"/><path d="M668 508 l10 16 h-20z" fill="#111"/>`)}`;
}
/* ---------- Salle 3 : salle des marchés Dow ---------- */
function sceneDow(st){
 const lit=st.light;
 return `<polygon points="0,0 1000,0 900,40 120,40" fill="#0b0b10"/>
 <polygon points="0,0 120,40 120,400 0,600" fill="#1b1b23"/><polygon points="1000,0 900,40 900,400 1000,600" fill="#1b1b23"/>
 <defs><linearGradient id="ny" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a22"/><stop offset="1" stop-color="#2b2156"/></linearGradient></defs>
 <rect x="120" y="40" width="780" height="360" fill="url(#ny)"/>
 ${[[130,240,40,160],[176,180,46,220],[228,260,34,140],[268,150,56,250],[330,220,40,180],[376,120,44,280],[426,200,50,200],[482,250,36,150],[524,170,48,230],[578,230,40,170],[624,130,52,270],[682,210,44,190],[732,260,40,140],[778,160,52,240],[836,230,56,170]].map(b=>`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" fill="#090b17"/>`).join("")}
 ${Array.from({length:60},(_,k)=>`<rect class="${k%7?"":"led"}" x="${136+(k*53)%750}" y="${170+(k*37)%200}" width="4" height="5" fill="#ffd36b" opacity=".8"/>`).join("")}
 ${[120,276,432,588,744,900].map(x=>`<rect x="${x-4}" y="40" width="8" height="360" fill="#2a2a34"/>`).join("")}
 ${H("clock",`<rect x="452" y="50" width="116" height="34" rx="4" fill="#050507" stroke="#33333d"/><text x="510" y="73" text-anchor="middle" fill="#ff4d4d" ${F} font-size="15">NEW YORK 17:23</text>`)}
 <polygon points="0,600 120,400 900,400 1000,600" fill="#101016"/><line x1="60" y1="500" x2="950" y2="500" stroke="#ffffff08"/>
 ${H("exit",`<polygon points="22,128 100,98 100,400 22,450" fill="#0d0d12"/><g class="elL"><polygon points="26,132 60,119 60,410 26,440" fill="#8f99a3"/></g><g class="elR"><polygon points="60,119 96,105 96,398 60,410" fill="#a3adb7"/></g><text x="60" y="92" text-anchor="middle" fill="#ff8fb1" ${F} font-size="14">ASCENSEUR</text>`,st.cert?"open":"")}
 ${cacT(46,310,st)}
 ${H("water",`<rect x="150" y="440" width="40" height="120" rx="4" fill="#d8dde2"/><rect x="154" y="400" width="32" height="44" rx="10" fill="#7fc4f088"/><rect x="164" y="470" width="12" height="8" fill="#2a5aa8"/>`)}
 ${H("locker",`<polygon points="912,180 984,150 984,520 912,500" fill="#6c757d"/><polygon points="918,190 978,166 978,330 918,346" fill="#7c858d"/>${[0,1,2].map(k=>`<line x1="926" y1="${210+k*10}" x2="970" y2="${196+k*10}" stroke="#4b5258" stroke-width="3"/>`).join("")}${st.m[1]?`<polygon points="918,190 878,206 878,360 918,346" fill="#7c858d"/><polygon points="918,190 978,166 978,330 918,346" fill="#222"/>`:tag(924,290,2)}`,st.m[1]?"open":"")}
 ${H("plant",`<rect x="856" y="440" width="70" height="134" fill="#000" fill-opacity="0"/><path d="M870 572 l-6 -40 h44 l-6 40z" fill="#333"/><path d="M886 532 q-30 -40 -6 -80 M886 532 q10 -50 34 -70 M886 532 q-6 -60 -2 -90" stroke="#3a8c45" stroke-width="7" fill="none" stroke-linecap="round"/>`)}
 <polygon points="200,430 840,430 870,462 170,462" fill="#22222b"/><rect x="170" y="462" width="700" height="56" fill="#141419"/><rect x="170" y="462" width="700" height="4" fill="${lit?"#ff4d4d55":"#0000"}"/>
 ${H("screens",[0,1,2].map(k=>`<rect x="${392+k*84}" y="${344}" width="78" height="56" rx="3" fill="#0a0a0e" stroke="#3a3a46" stroke-width="3"/><rect x="${396+k*84}" y="348" width="70" height="48" fill="${!lit?"#050507":st.m[2]?(st.risk?"#1d4d32":"#1a0d12"):"#120a10"}"/>${lit?(st.m[2]?`<text x="${431+k*84}" y="377" text-anchor="middle" fill="#5fd18b" ${F} font-size="10">${st.risk?["RAPPORT","D'AUDIT","PRÊT"][k]:["ACCESS","GRANTED","RISQUES ?"][k]}</text>`:`<polyline points="${400+k*84},360 ${414+k*84},366 ${428+k*84},362 ${442+k*84},380 ${460+k*84},388" fill="none" stroke="#ff4d4d" stroke-width="2"/>`):""}<rect x="${427+k*84}" y="400" width="8" height="30" fill="#2a2a34"/>`).join("")+(st.m[2]?"":tag(472,410,2)))}
 ${H("phone",`<rect x="648" y="414" width="44" height="18" rx="4" fill="#2a2a34"/><path d="M650 414 q20 -16 40 0" stroke="#111" stroke-width="7" fill="none"/>`)}
 ${H("case",`<rect x="190" y="396" width="92" height="38" rx="5" fill="#3b2a1e"/><rect x="222" y="388" width="28" height="9" rx="3" fill="none" stroke="#c9a227" stroke-width="3"/>${st.m[0]?`<polygon points="190,396 282,396 276,372 196,372" fill="#4a3526"/>`:tag(212,410,3)}`,st.m[0]?"open":"")}
 ${H("mug",`<rect x="708" y="406" width="26" height="28" rx="3" fill="#f4f1ea"/><path d="M734 412 q12 2 0 16" stroke="#f4f1ea" stroke-width="4" fill="none"/><text x="721" y="424" text-anchor="middle" font-size="8" font-weight="700" fill="#b3202a">#1</text>`)}
 ${H("lamp",`<rect x="770" y="356" width="72" height="80" fill="#000" fill-opacity="0"/><rect x="776" y="424" width="40" height="8" rx="3" fill="#2a2a34"/><path d="M796 424 l-14 -40 l26 -14" stroke="#2a2a34" stroke-width="6" fill="none"/><path d="M800 366 l30 -6 l6 22 z" fill="${lit?"#ffd36b":"#3a3a46"}"/>${lit?`<polygon points="818,378 836,384 870,430 790,430" fill="#ffd36b22"/>`:""}`)}`;
}
const SCENES={snep:sceneSNEP,braskem:sceneBraskem,arkema:sceneArkema,dow:sceneDow};
const AUD={snep:[110,592],braskem:[600,592],arkema:[905,592],dow:[335,594]};
const HUMF={snep:55,braskem:90,arkema:120,dow:70};

function scene(i){const r=ROOMS[i],st=S.st[i],a=AUD[r.id];
 return `<svg class="scene" viewBox="0 0 1000 600" role="img" aria-label="${r.name}">${SCENES[r.id](st)}<g id="aud" class="hot" tabindex="0" role="button" aria-label="ISLAM, votre auditrice">${auditrice(a[0],a[1],st.walked?"idle":"walk",1.02)}</g></svg>`}

/* ---------- déroulé ---------- */
function stepOf(st){return !st.light?0:!st.m[0]?1:!st.m[1]?2:!st.m[2]?3:!st.risk?4:!st.cert?5:6}
function intro(){
 S.room=-1;ambient(false);
 app.innerHTML=`<section class="wrap intro">
  <div><span class="tag">Mission d'audit · escape room</span>
   <h1>Personne ne sort sans <span>certifier</span></h1>
   <p class="lead">Exercice 2025, veille de l'assemblée générale. Quatre salles vous attendent : le bureau du DAF de la SNEP, son miroir brésilien Braskem, le laboratoire d'Arkema et la salle des marchés de Dow. Chaque sortie reste fermée tant que les comptes de la société ne sont pas certifiés.</p>
   <ol class="rules"><li>Le dossier de chaque salle est sous vos yeux. Les questions, elles, sont cachées : fouillez la salle pour trouver les cadenas, et méfiez-vous des fausses pistes.</li><li>Chaque code se calcule à partir des vrais chiffres publiés, comme une procédure d'audit.</li><li>Devant chaque sortie, le terminal CAC : présentez vos conclusions, puis validez l'avis. Sans avis, pas de sortie.</li><li>Les quatre clés ouvrent le coffre final.</li></ol>
   <div class="row" style="margin:14px 0" role="group" aria-label="Durée">${[30,45,60].map(m=>`<button class="chip" type="button" data-m="${m}" aria-pressed="${m*60===S.dur}">${m} min</button>`).join("")}</div>
   <p class="note" style="margin:0 0 14px">Un indice du maître du jeu coûte 2 minutes. Une erreur coûte 30 secondes.</p>
   <button class="primary" id="go" type="button">Entrer dans la première salle</button>
   <p class="crew">Cabinet FIDEX FIVE : HMIMED Islam, EL KHOUMSI Kaoutar, BAZZAZ Fatima Zahra, ELHAISSI Fatima Zahra, NABIL Salma · Filière CCA TA 2026</p></div>
  <div class="stage"><svg class="scene" viewBox="0 0 600 600" role="img" aria-label="ISLAM devant la porte"><rect width="600" height="600" fill="#15171b"/><polygon points="0,600 120,470 480,470 600,600" fill="#0d0e10"/><rect x="300" y="150" width="170" height="320" fill="#2b2420"/><rect x="310" y="160" width="150" height="310" fill="#4a3a2e"/><rect x="345" y="250" width="80" height="28" rx="3" fill="#111"/><text x="385" y="270" text-anchor="middle" fill="#e5322d" ${F} font-size="16">VERROUILLÉ</text>${auditrice(170,560,"idle",1.2)}</svg><div class="torch" style="--x:45%;--y:55%"></div></div>
 </section>`;
 app.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{S.dur=S.left=+b.dataset.m*60;app.querySelectorAll(".chip").forEach(x=>x.setAttribute("aria-pressed",x===b));draw()});
 $("#go").onclick=()=>{beep(180,.6,"sawtooth");fade("Salle 1<br>"+ROOMS[0].name,()=>{S.run=true;room(0)})};
}
const pips=i=>`<div class="pips">${Array.from({length:ROOMS.length+1},(_,k)=>k).map(k=>`<span class="${k<i?"d":k===i?"n":""}"></span>`).join("")}</div>`;
function room(i){
 S.room=i;S.st[i]=S.st[i]||{light:false,m:[0,0,0],reveal:false,risk:false,cert:false,walked:false,li:0};window.scrollTo(0,0);
 const r=ROOMS[i];
 app.innerHTML=`<section class="wrap">
  <div class="title-row"><div><span class="tag">Salle ${i+1} sur ${ROOMS.length} · ${r.flag}</span><h2>${r.name}</h2></div>${pips(i)}</div>
  <div class="stage${S.st[i].light?" lit":""}" id="stage"><div id="sc">${scene(i)}</div><div class="torch" id="torch"></div><div class="stamp" id="stamp">CERTIFIÉ</div><div class="talkbox" id="talk"></div></div>
  <h3 class="dossier-t">Le dossier de la salle</h3><div class="dossier" id="dossier">${r.docs.map(d=>`<article class="doc"><h4>${d.t}</h4><ul>${d.l.map(x=>`<li>${x}</li>`).join("")}</ul></article>`).join("")}</div><h3 class="dossier-t">Constats d'audit</h3><ul class="constats" id="inv"></ul>
  <div class="row" style="margin-top:10px"><button type="button" id="hintb">Appeler ${r.mj} (indice, −2 min)</button></div>
 </section>`;
 const stg=$("#stage"),torch=$("#torch");
 const mv=e=>{const b=stg.getBoundingClientRect();torch.style.setProperty("--x",(e.clientX-b.left)+"px");torch.style.setProperty("--y",(e.clientY-b.top)+"px")};
 stg.addEventListener("pointermove",mv);stg.addEventListener("pointerdown",mv);
 act($("#hintb"),mjHint);
 bind();ambient(true,HUMF[r.id]);
 setTimeout(()=>{S.st[i].walked=true;const w=$("#aud .walk");if(w)w.classList.replace("walk","idle");sayA(r.T.intro)},2300);
}
function refresh(){$("#sc").innerHTML=scene(S.room);bind()}
function inv(){
 const r=ROOMS[S.room],st=R(),list=r.m.map((m,k)=>st.m[k]?m.c:null).concat(st.risk?[r.rc]:[]).filter(Boolean);
 $("#inv").innerHTML=list.length?list.map(c=>`<li>${c}</li>`).join(""):`<li class="none">Aucun constat pour l'instant. Les cadenas cachent les questions.</li>`;
}
function bind(){
 const r=ROOMS[S.room],st=R(),T=r.T;
 Object.entries(r.objs).forEach(([id,o])=>act(document.getElementById(id),()=>use(id,o)));
 act($("#aud"),()=>{sayA(T.lines[st.li%T.lines.length]);st.li++});
 inv();
}
function use(id,o){
 const r=ROOMS[S.room],st=R(),T=r.T;
 if(o.k==="light"){if(st.light)return sayA(T.lightAgain);st.light=true;beep(900,.05);const g=$("#stage");g.classList.add("lit","flicker");setTimeout(()=>g.classList.remove("flicker"),800);refresh();return sayA(T.light)}
 if(o.k==="decoy")return sayA(o.say);
 if(o.k==="doc"){if(!st.light)return sayA(T.dark);st.got[o.d]=1;inv();return showDoc(o.d,o.say)}
 if(o.k==="lock"){
  if(o.reveal&&!st.reveal){st.reveal=true;beep(260,.3,"triangle");refresh();return sayA(T.reveal)}
  if(!st.m[o.n])return keypad(o.n);
  if(!st.light)return sayA(T.dark);
  return showConstat(o.n)}
 if(o.k==="pc"){if(!st.m[o.n])return keypad(o.n);if(!st.risk)return riskModal();return sayA(T.after)}
 if(o.k==="cert"){if(st.cert)return sayA(T.certAgain);if(!st.risk)return sayA(T.certBefore);return synthese()}
 if(o.k==="exit"){if(st.cert)return next();beep(140,.3,"sawtooth");return sayA(T.exit)}
}
function say(who,text,btns,mj){const t=$("#talk");if(!t)return;t.className="talkbox on"+(mj?" mj":"");t.innerHTML=`<div class="who">${who}</div><div><p>${text}</p><div class="row">${btns.map((b,k)=>`<button type="button" data-b="${k}" class="${k===0?"primary":""}">${b[0]}</button>`).join("")}</div></div>`;t.querySelectorAll("button").forEach(b=>b.onclick=()=>btns[+b.dataset.b][1]());
 const a=$("#aud g g");if(a&&!mj){a.classList.add("talk");clearTimeout(say._t);say._t=setTimeout(()=>a.classList.remove("talk"),2600)}}
function hush(){const t=$("#talk");if(t)t.classList.remove("on")}
const sayA=txt=>{say("ISLAM, auditrice FIDEX",txt,[["OK",hush]]);clearTimeout(sayA._t);sayA._t=setTimeout(hush,7000)};
const cap=s=>s[0].toUpperCase()+s.slice(1);
function mjHint(){clearTimeout(sayA._t);
 if(S.room<0||S.room>=ROOMS.length)return;const r=ROOMS[S.room],st=R(),s=stepOf(st);
 if(s>=6)return say(cap(r.mj),"Tout est fait ici. La sortie vous attend.",[["Merci",hush]],1);
 say(cap(r.mj),"Un indice vous coûtera 2 minutes. On y va ?",[["Oui",()=>{S.hints++;penal(120,"Indice : −2 min");
   const extra=s>=1&&s<=3?" "+r.m[s-1].h:s===4?" "+r.riskH:"";say(cap(r.mj),(r.T.hints[s]||"")+extra,[["Compris",hush]],1)}],["Non",hush]],1)}
function showConstat(n){const r=ROOMS[S.room];openModal(`<p class="proc">Procédure : ${r.m[n].p}</p><h3>${r.m[n].t}</h3><p style="font-size:18px">${r.m[n].c}</p><div class="row"><button class="primary" type="button" id="cl">Noter le constat</button></div>`);$("#cl").onclick=closeModal}
function showDoc(k,line){const d=ROOMS[S.room].docs[k];beep(520,.08,"triangle");openModal(`${line?`<p class="found">${line}</p>`:""}<article class="doc"><h4>${d.t}</h4><ul>${d.l.map(x=>`<li>${x}</li>`).join("")}</ul></article><div class="row"><button class="primary" type="button" id="cl">Ranger dans l'inventaire</button></div>`);$("#cl").onclick=closeModal}
function keypad(n){
 const r=ROOMS[S.room],m=r.m[n];let v="";
 openModal(`<p class="proc">Procédure : ${m.p}</p><h3>${m.t}</h3><p>${m.q}</p><div class="pad"><div class="screen" id="scr">${"_ ".repeat(m.len).trim()}</div>${[1,2,3,4,5,6,7,8,9].map(d=>`<button type="button" data-k="${d}">${d}</button>`).join("")}<button type="button" data-k="c">Eff.</button><button type="button" data-k="0">0</button><button type="button" data-k="ok" class="primary">OK</button></div><button type="button" id="cl">Fermer</button>`);
 const show=()=>{$("#scr").textContent=(v+"_".repeat(m.len-v.length)).split("").join(" ")};
 const press=k=>{if(k==="c"){v="";show();return}if(k==="ok"){
   if(v===m.a){R().m[n]=1;beep(660,.15);setTimeout(()=>beep(990,.25),140);refresh();toast(r.T.opened[n]);
    openModal(`<p class="proc">Procédure : ${m.p}</p><h3>${m.t} s'ouvre</h3><p style="font-size:18px">${m.c}</p><div class="row"><button class="primary" type="button" id="cl">${n===2?"Ouvrir la cartographie des risques":"Noter le constat"}</button></div>`);$("#cl").onclick=()=>{closeModal();if(n===2)riskModal()}}
   else{v="";show();shake();alarm();penal(30,r.T.wrong+" −30 s")}return}
  if(v.length<m.len){v+=k;beep(400+ +k*40,.05);show()}};
 $("#sheet").querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>press(b.dataset.k));$("#cl").onclick=closeModal;
 $("#sheet").onkeydown=e=>{if(/^[0-9]$/.test(e.key))press(e.key);if(e.key==="Enter")press("ok");if(e.key==="Backspace")press("c")};
}
function riskModal(){
 const r=ROOMS[S.room];
 openModal(`<p class="proc">Procédure : identification des risques inhérents</p><h3>Cartographie des risques · ${r.co}</h3><p>Reliez chaque constat au risque inhérent qu'il révèle.</p><div class="match">${r.risk.map((p,j)=>`<label>${p[0]}<select id="s${j}"><option value="">Choisir…</option>${CATS.map((c,ci)=>`<option value="${ci}">${c}</option>`).join("")}</select></label>`).join("")}</div><div class="row"><button class="primary" type="button" id="try">Valider la cartographie</button><button type="button" id="cl">Fermer</button></div>`);
 $("#cl").onclick=closeModal;
 $("#try").onclick=()=>{if(r.risk.every((p,j)=>$("#s"+j).value===String(p[1]))){R().risk=true;closeModal();beep(500,.4,"triangle");refresh();toast("Cartographie validée : nouveau constat noté")}else{shake();alarm();penal(30,"Cartographie incorrecte : −30 s")}};
}
function synthese(){
 const r=ROOMS[S.room],st=R(),list=r.m.map(m=>m.c).concat([r.rc]);
 openModal(`<p class="proc">Terminal CAC · étape 1 sur 2</p><h3>Présentez vos conclusions · ${r.co}</h3><p>Avant de rendre l'avis, l'équipe raconte ce qu'elle a découvert dans cette salle.</p><ol class="constats">${list.map(c=>`<li>${(c=c.replace(/^Constat : /,""),c[0].toUpperCase()+c.slice(1))}</li>`).join("")}</ol><p class="note">Moment de narration : prenez le temps d'expliquer chaque constat au public.</p><div class="row"><button class="primary" type="button" id="go2">Passer à l'avis du CAC</button><button type="button" id="cl">Fermer</button></div>`);
 $("#cl").onclick=closeModal;$("#go2").onclick=certModal;
}
function certModal(){
 const r=ROOMS[S.room],c=r.cert;
 openModal(`<p class="proc">Terminal CAC · étape 2 sur 2 · formulation de l'opinion</p><h3>Rapport sur les comptes · ${r.co}</h3><p>Quelle opinion signez-vous, et sur quel fondement ?</p>
  <div class="match"><label>Opinion<select id="op"><option value="">Choisir…</option>${OPS.map((o,k)=>`<option value="${k}">${o}</option>`).join("")}</select></label>
  <label>Fondement principal<select id="why"><option value="">Choisir…</option>${c.why.map((o,k)=>`<option value="${k}">${o}</option>`).join("")}</select></label></div>
  <p class="note">${c.note}</p>
  <div class="row"><button class="primary" type="button" id="sign">Signer</button><button type="button" id="cl">Fermer</button></div><p id="fb" style="color:#ffb3b3;font-size:15px"></p>`);
 $("#cl").onclick=closeModal;
 $("#sign").onclick=()=>{if($("#op").value===String(c.a)&&$("#why").value===String(c.w)){R().cert=true;closeModal();beep(200,.15);setTimeout(()=>beep(330,.8,"sawtooth"),180);$("#stamp").classList.add("on");
   setTimeout(()=>{$("#stamp").classList.remove("on");refresh();sayA(r.T.done+" Sur la serrure, une clé porte le chiffre "+r.digit+". Notez-le.")},1600)}
  else{shake();alarm();penal(30,"Opinion rejetée : −30 s");$("#fb").textContent=c.no}};
}
function next(){const i=S.room;ambient(false);if(i<ROOMS.length-1)fade("Salle "+(i+2)+"<br>"+ROOMS[i+1].name,()=>room(i+1));else fade("Dernière salle<br>Le coffre",vault)}

function vault(){
 S.room=ROOMS.length;window.scrollTo(0,0);
 app.innerHTML=`<section class="wrap">
  <div class="title-row"><div><span class="tag">Sous-sol · le plan de mission</span><h2>Le coffre de FIDEX FIVE</h2></div>${pips(3)}</div>
  <div class="stage lit" id="stage"><svg class="scene" viewBox="0 0 1000 600" role="img" aria-label="La salle du coffre">
   <defs><radialGradient id="vg"><stop offset="0" stop-color="#a3acb4"/><stop offset="1" stop-color="#4b535b"/></radialGradient></defs>
   <polygon points="0,0 1000,0 820,60 180,60" fill="#15181b"/><polygon points="0,0 180,60 180,420 0,600" fill="#1d2125"/><polygon points="1000,0 820,60 820,420 1000,600" fill="#1d2125"/><rect x="180" y="60" width="640" height="360" fill="#262a2f"/><polygon points="0,600 180,420 820,420 1000,600" fill="#121417"/>
   ${Array.from({length:6},(_,k)=>`<rect x="${200+k*104}" y="300" width="90" height="110" fill="#30353b" stroke="#3d434a"/>`).join("")}
   <circle cx="540" cy="220" r="140" fill="#3a4047"/><circle cx="540" cy="220" r="124" fill="url(#vg)" stroke="#2a2f34" stroke-width="8"/>${Array.from({length:12},(_,k)=>{const a=k*Math.PI/6;return `<circle cx="${540+106*Math.cos(a)}" cy="${220+106*Math.sin(a)}" r="6" fill="#2f353b"/>`}).join("")}
   ${H("dial",`<circle cx="540" cy="220" r="50" fill="#1d2126" stroke="#c9a227" stroke-width="5"/><rect x="502" y="206" width="76" height="28" rx="4" fill="#0a0b0d"/><text x="540" y="227" text-anchor="middle" fill="#5fd18b" ${F} font-size="22" id="dtext">${S.vault?"7 5 3 9":"_ _ _ _"}</text>`)}
   <g id="aud" class="hot" tabindex="0" role="button" aria-label="ISLAM">${auditrice(160,592,"walk",1.02)}</g>
  </svg><div class="talkbox" id="talk"></div></div>
 </section>`;
 act($("#aud"),()=>sayA("Quatre salles, quatre clés. L'ordre compte."));
 act($("#dial"),()=>{if(S.vault)return planModal();let v="";
  openModal(`<h3>Le cadran du coffre</h3><div class="pad"><div class="screen" id="scr">_ _ _ _</div>${[1,2,3,4,5,6,7,8,9].map(d=>`<button type="button" data-k="${d}">${d}</button>`).join("")}<button type="button" data-k="c">Eff.</button><button type="button" data-k="0">0</button><button type="button" data-k="ok" class="primary">OK</button></div><button type="button" id="cl">Fermer</button>`);
  const show=()=>{$("#scr").textContent=(v+"____".slice(v.length)).split("").join(" ")};
  const press=k=>{if(k==="c"){v="";return show()}if(k==="ok"){if(v===FINAL.code){S.vault=true;closeModal();$("#dtext").textContent="7 5 3 9";beep(330,.8,"sawtooth");toast("Le coffre s'ouvre lourdement");setTimeout(planModal,800)}else{v="";show();shake();alarm();penal(30,"Le cadran se bloque : −30 s")}return}if(v.length<4){v+=k;beep(400+ +k*40,.05);show()}};
  $("#sheet").querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>press(b.dataset.k));$("#cl").onclick=closeModal;
  $("#sheet").onkeydown=e=>{if(/^[0-9]$/.test(e.key))press(e.key);if(e.key==="Enter")press("ok")}});
 setTimeout(()=>{const w=$("#aud .walk");if(w)w.classList.replace("walk","idle");sayA("Le sous-sol de FIDEX FIVE. Ce coffre ne s'ouvre qu'avec ce que nous avons rapporté des quatre salles.")},2300);
}
function planModal(){
 openModal(`<p class="proc">Procédure : planification de la mission</p><h3>Le plan de mission</h3><p>Pour chaque société, choisissez la zone d'audit prioritaire.</p>
  <div class="match">${FINAL.plan.map((p,j)=>`<label>${p.co}<select id="p${j}"><option value="">Choisir…</option>${p.o.map((o,oi)=>`<option value="${oi}">${o}</option>`).join("")}</select></label>`).join("")}</div>
  <div class="row"><button class="primary" id="sign" type="button">Valider et sortir</button><button id="cl" type="button">Fermer</button></div>`);
 $("#cl").onclick=closeModal;
 $("#sign").onclick=()=>{if(FINAL.plan.every((p,j)=>$("#p"+j).value===String(p.a))){S.run=false;closeModal();fade("Mission accomplie",()=>end(true))}else{shake();alarm();penal(30,"Le plan ne tient pas : −30 s")}};
}
function end(win){
 S.room=99;ambient(false);draw();window.scrollTo(0,0);beep(win?880:90,win?.8:1.2,win?"triangle":"sawtooth");
 app.innerHTML=`<section class="wrap"><span class="tag">${win?"Vous êtes sortis":"Temps écoulé"}</span>
  <h2 style="font-size:clamp(38px,7vw,72px);font-weight:900">${win?"Quatre avis rendus. Vous êtes libres.":"L'assemblée générale a commencé sans vous."}</h2>
  <div class="stats"><div><b>${fmt(S.left)}</b>restant</div><div><b>${fmt(S.dur-S.left)}</b>utilisé</div><div><b>${S.hints}</b>indices</div><div><b>${S.errors}</b>erreurs</div></div>
  <h3 style="font-size:28px;margin-top:18px">Ce que les quatre salles ont révélé</h3>
  <table class="recap stack"><thead><tr><th>Société</th><th>Risques inhérents</th><th>Indices chiffrés</th><th>Opinion simulée</th></tr></thead><tbody>${RECAP.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>
  <div class="row" style="margin-top:22px"><button class="primary" id="again" type="button">Rejouer</button></div>
  <p class="src">Sources (exercice 2025) : SNEP, communiqués relayés par <a href="https://boursenews.ma/article/marches/SNEP-resultats-2025">Boursenews (résultats 2025)</a> et <a href="https://boursenews.ma/web-tv/detail/marches/SNEP-indicateurs-T4-2025">indicateurs T4 2025</a> · Braskem, <a href="https://quartr.com/events/braskem-s-a-brkm5-q4-2025_FgrF7elq">résultats 2025</a> et rapport de KPMG du 26 mars 2026 · Arkema, <a href="https://www.businesswire.com/news/home/20260225543765/en/">résultats annuels 2025</a> · Dow, <a href="https://investors.dow.com/en/news/news-details/2026/Dow-reports-fourth-quarter-2025-results/default.aspx">résultats du 4e trimestre 2025</a>. Opinions simulées à but pédagogique, sauf celle de Braskem (avis réel) ; personnages et décors fictifs.</p></section>`;
 $("#again").onclick=()=>{S={...S,left:S.dur,run:false,st:{},hints:0,errors:0,vault:false};draw();intro()};
}
const WHERE={snep:["Lumière : les rideaux de la fenêtre","Tiroir du bureau","Coffre mural : cliquer d'abord le tableau de l'usine","Ordinateur portable → cartographie","Terminal CAC devant la porte en cèdre","Fausses pistes : théière, parapheur, ficus, corbeille, étagère, tapis"],
 braskem:["Lumière : le projecteur de chantier, à gauche","Pupitre de commande (devant)","Conteneur orange « Miroir »","Synoptique au mur → cartographie","Terminal CAC devant le rideau métallique","Fausses pistes : miroir, casque, carte du Brésil, sacs de PVC"],
 arkema:["Lumière : le disjoncteur, mur de gauche","Réfrigérateur à échantillons","Armoire jaune","Microscope → cartographie","Terminal CAC devant le sas","Fausses pistes : cahier, fioles, affiche, extincteur, fût"],
 dow:["Lumière : la lampe de bureau, à droite","Attaché-case","Casier du risk manager, mur de droite","Mur d'écrans → cartographie","Terminal CAC devant l'ascenseur","Fausses pistes : mug, fontaine, horloge, plante, téléphone"]};
function answers(){
 const i=S.room;let h;
 if(i>=0&&i<ROOMS.length){const r=ROOMS[i];h=`<h3>Réponses · ${r.co}</h3><ul class="ans">${WHERE[r.id].map(w=>`<li>${w}</li>`).join("")}${r.m.map(m=>`<li>${m.t} : <b>${m.a}</b></li>`).join("")}<li>Cartographie :<ul>${r.risk.map(p=>`<li>${p[0]} → ${CATS[p[1]]}</li>`).join("")}</ul></li><li>Opinion : <b>${OPS[r.cert.a]}</b></li><li>Fondement : ${r.cert.why[r.cert.w]}</li><li>Chiffre de la clé : <b>${r.digit}</b></li></ul>`}
 else h=`<h3>Réponses · coffre</h3><ul class="ans"><li>Code : <b>7539</b></li>${FINAL.plan.map(p=>`<li>${p.co} → ${p.o[p.a]}</li>`).join("")}</ul>`;
 openModal(h+`<button class="primary" type="button" id="cl">Fermer</button>`);$("#cl").onclick=closeModal;
}

$("#pause").onclick=()=>{if(S.room<0||S.room>ROOMS.length)return;S.run=!S.run;draw()};
$("#sound").onclick=e=>{S.sound=!S.sound;e.target.textContent="Son : "+(S.sound?"oui":"non");ambient(S.sound&&S.room>=0&&S.room<ROOMS.length,S.room>=0&&S.room<ROOMS.length?HUMF[ROOMS[S.room].id]:55)};
$("#anim").onclick=answers;
$("#full").onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>toast("Plein écran indisponible ici"))}catch(e){toast("Plein écran indisponible ici")}};
setInterval(()=>{if(!S.run)return;S.left--;draw();if(S.left===300)toast("Plus que 5 minutes !");if(S.left<=0){S.run=false;closeModal();end(false)}},1000);
draw();intro();
}
