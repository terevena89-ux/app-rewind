// World (M) and France (F) events, 3 max per day, most striking first (the first one shows in the cell).
// Hand-sorted once from French Wikipedia's monthly pages: fixed file, no network. New year = add "# AAAA-MM" blocks.
const LISTE = `
# 2021-01
1 M Le Royaume-Uni sort du marché unique européen|F Naissance de la Collectivité européenne d'Alsace
2 F Couvre-feu avancé à 18 h dans 15 départements
4 M L'Arabie saoudite rouvre sa frontière avec le Qatar
6 M Assaut du Capitole à Washington
9 M Crash du vol Sriwijaya Air 182 en Indonésie
10 M Sadyr Japarov élu président du Kirghizistan
13 M Donald Trump mis en accusation une deuxième fois|F Première greffe des deux bras et des épaules, à Lyon
14 M Yoweri Museveni réélu en Ouganda
15 M Le Covid-19 dépasse 2 millions de morts|M Séisme sur l'île de Célèbes en Indonésie
16 F Couvre-feu à 18 h dans toute la métropole
17 M Alexeï Navalny arrêté à son retour en Russie
20 M Investiture de Joe Biden
21 M Double attentat-suicide à Bagdad
23 M Manifestations en Russie pour Navalny|M Émeutes contre le couvre-feu aux Pays-Bas
24 M Marcelo Rebelo de Sousa réélu au Portugal
26 M Le Covid-19 dépasse 100 millions de cas|M Démission de Giuseppe Conte en Italie
29 F Le gouvernement renonce à un troisième confinement
# 2021-02
1 M Coup d'État militaire en Birmanie
3 M Mario Draghi chargé de former le gouvernement italien|F L'État condamné pour inaction climatique
7 M Super Bowl : victoire de Tampa Bay et Tom Brady|M Inondation meurtrière dans l'Uttarakhand en Inde
8 F Mort du scénariste Jean-Claude Carrière
9 M La sonde émiratie Al-Amal en orbite autour de Mars
11 F Abandon du terminal 4 de Roissy
12 F Victoires de la musique : Benjamin Biolay et Pomme
13 M Donald Trump acquitté par le Sénat|M Mario Draghi prend la tête du gouvernement italien
14 M Élections au Parlement de Catalogne
18 M Le rover Perseverance se pose sur Mars
21 M Élection présidentielle au Niger
22 F Daft Punk annonce sa séparation|M L'ambassadeur d'Italie tué en RD Congo
24 M Port Elizabeth devient Gqeberha en Afrique du Sud
26 M Enlèvement de plus de 300 lycéennes à Jangebe au Nigeria
28 M Golden Globes : Nomadland récompensé
# 2021-03
1 F Nicolas Sarkozy condamné dans l'affaire des écoutes
2 F Macron reconnaît l'assassinat d'Ali Boumendjel
3 F Dissolution de Génération identitaire|M Début de manifestations au Sénégal
4 M Séisme au large de la Nouvelle-Zélande
5 M Visite historique du pape François en Irak
6 F Le Pas-de-Calais confiné le week-end
7 M Explosions de Bata en Guinée équatoriale|F Mort d'Olivier Dassault en hélicoptère
10 F Incendie du centre de données OVHcloud à Strasbourg
12 F César : Adieu les cons, meilleur film
14 M Grammy Awards : record de Beyoncé
15 M Massacre de Darey-Daye au Niger
16 M Fusillades dans des salons de massage à Atlanta
17 M Mort du président tanzanien John Magufuli|M Élections législatives aux Pays-Bas
18 M L'Espagne légalise l'euthanasie
20 F Troisième confinement dans 16 départements
21 M Élection présidentielle au Congo-Brazzaville|M Massacre de Tillia au Niger
22 M Fusillade de Boulder aux États-Unis
23 M L'Ever Given bloque le canal de Suez|M Élections législatives en Israël
25 F Mort du cinéaste Bertrand Tavernier|M Les éléphants d'Afrique classés en danger
26 M Accident ferroviaire de Sohag en Égypte
27 M La ville de Palma attaquée au Mozambique
30 M Début des émeutes en Irlande du Nord
# 2021-04
2 M Déraillement d'un train Taroko Express à Taïwan
3 F Le confinement étendu à toute la métropole|M Parade des momies royales au Caire
4 M Élections législatives en Bulgarie|M Vjosa Osmani élue présidente du Kosovo
6 M Le Sofagate à Ankara|M Élections au Groenland
9 M Mort du prince Philip
11 M Élection présidentielle au Tchad|M Élections générales au Pérou
15 M Fusillade d'Indianapolis
17 M Obsèques du prince Philip|M Le Covid-19 dépasse 3 millions de morts
18 M Annonce de la Super Ligue européenne de football
19 M Premier vol de l'hélicoptère Ingenuity sur Mars|M Miguel Díaz-Canel à la tête du PC cubain
20 M Mort du président tchadien Idriss Déby|M Derek Chauvin coupable du meurtre de George Floyd
21 M Naufrage du sous-marin indonésien Nanggala
23 F Attentat de Rambouillet|F Thomas Pesquet repart vers l'ISS
24 M Joe Biden reconnaît le génocide arménien
25 M Oscars : Nomadland, meilleur film|M Élections législatives en Albanie
28 M Début des grandes manifestations en Colombie
29 M La Chine lance sa station spatiale Tiangong
30 M Bousculade mortelle du mont Méron en Israël
# 2021-05
1 M Début du retrait américain d'Afghanistan
3 M Accident du métro de Mexico|M Bill et Melinda Gates annoncent leur divorce
4 M Naissance de nonuplés maliens
5 F Bicentenaire de la mort de Napoléon
6 M Élections en Écosse, victoire du SNP|M Opération policière meurtrière à Jacarezinho au Brésil
7 M Heurts à Jérusalem, sur l'esplanade des Mosquées
8 M Attentat contre une école de filles à Kaboul
10 M Début de la guerre de onze jours à Gaza
11 M Fusillade dans une école de Kazan en Russie
14 M Penpa Tsering élu chef du gouvernement tibétain en exil
15 M Le rover chinois Zhurong se pose sur Mars
16 M Élection de l'Assemblée constituante au Chili
18 M Crise migratoire à Ceuta|F Sommet sur les économies africaines à Paris
19 F Réouverture des terrasses, cinémas et commerces
21 M Cessez-le-feu entre Israël et le Hamas
22 M Eurovision : Måneskin gagne, Barbara Pravi deuxième|M Éruption du Nyiragongo en RD Congo
23 F Lille champion de France de football|M La Biélorussie détourne un avion de ligne|M Chute du téléphérique de Stresa en Italie
24 M Coup d'État au Mali
26 M Bachar el-Assad réélu en Syrie|M Éclipse totale de Lune
27 M Macron reconnaît les responsabilités de la France au Rwanda
28 M L'Allemagne reconnaît le génocide des Héréros et des Namas
29 M Chelsea gagne la Ligue des champions
30 F Début de Roland-Garros
31 F Vaccination contre le Covid-19 ouverte à tous les adultes
# 2021-06
2 F Panne géante des numéros d'urgence|M Isaac Herzog élu président d'Israël
5 M Massacre de Solhan au Burkina Faso|F Ouverture du musée Champollion à Vif
6 M Second tour de la présidentielle au Pérou
7 M Accident ferroviaire de Daharki au Pakistan
8 F Emmanuel Macron giflé dans la Drôme
9 F Réouverture des cafés et restaurants en salle
10 F Macron annonce la fin de l'opération Barkhane|M Éclipse annulaire de Soleil
11 M Début de l'Euro 2020 de football|M Sommet du G7 en Cornouailles
12 M Malaise de Christian Eriksen à l'Euro|M Élections législatives en Algérie
13 F Djokovic gagne Roland-Garros|M Naftali Bennett remplace Netanyahou
14 M Sommet de l'OTAN à Bruxelles
15 F Vaccination ouverte dès 12 ans
16 M Sommet Biden-Poutine à Genève
18 M Ebrahim Raïssi élu président de l'Iran
20 F Fin du couvre-feu|F Premier tour des élections régionales
21 M Élections législatives en Éthiopie
24 M Effondrement d'un immeuble à Surfside en Floride
25 M Derek Chauvin condamné à 22 ans et demi de prison
26 F Départ du Tour de France à Brest
27 F Second tour des élections régionales
28 M La Suisse élimine la France à l'Euro
29 F La PMA ouverte à toutes les femmes
30 F Fin des jauges dans les commerces et restaurants
# 2021-07
1 M Centenaire du Parti communiste chinois
2 M Cyberattaque mondiale Kaseya
3 M Glissement de terrain d'Atami au Japon
6 F Ouverture du Festival de Cannes
7 M Le président haïtien Jovenel Moïse assassiné
10 M L'Argentine gagne la Copa América
11 M L'Italie championne d'Europe de football|M Richard Branson dans l'espace|M Manifestations à Cuba
12 F Macron annonce l'extension du passe sanitaire
14 M Inondations meurtrières en Allemagne et en Belgique
16 F Éric Dupond-Moretti mis en examen
17 F Titane, Palme d'or à Cannes
18 M Révélations sur le logiciel espion Pegasus|F Tadej Pogačar gagne le Tour de France
19 M Pedro Castillo proclamé président du Pérou
20 M Jeff Bezos dans l'espace|M Inondations de Zhengzhou en Chine
21 M Brisbane choisie pour les JO de 2032|M Liverpool perd son classement à l'UNESCO
23 M Ouverture des Jeux olympiques de Tokyo
25 M Le président tunisien suspend le Parlement
26 M Najib Mikati désigné Premier ministre au Liban
27 M Les deux Corées rétablissent leurs lignes directes
28 M Grands incendies en Turquie
# 2021-08
1 F Esteban Ocon gagne le Grand Prix de Hongrie
5 F Promulgation de la loi sur le passe sanitaire|M Lionel Messi quitte Barcelone
6 M Grands incendies en Grèce
7 M Les handballeurs français champions olympiques
8 M Clôture des Jeux olympiques de Tokyo
9 M Rapport alarmant du GIEC sur le climat|F Passe sanitaire obligatoire dans les cafés
10 F Lionel Messi signe au PSG
12 M Hakainde Hichilema élu président de la Zambie
14 M Séisme meurtrier en Haïti
15 M Les talibans prennent Kaboul
16 F Grand incendie dans le Var|M Le Premier ministre malaisien démissionne
21 M Ismail Sabri Yaakob Premier ministre de Malaisie
22 F L'entrée de Joséphine Baker au Panthéon annoncée
24 M Ouverture des Jeux paralympiques de Tokyo|M L'Algérie rompt avec le Maroc|M Mort de Charlie Watts
26 M Attentat à l'aéroport de Kaboul
29 M L'ouragan Ida frappe la Louisiane
30 M Fin du retrait américain d'Afghanistan
# 2021-09
5 M Coup d'État en Guinée
6 F Mort de Jean-Paul Belmondo
8 F Ouverture du procès des attentats du 13-Novembre|M Élections législatives au Maroc
9 F Hommage national à Jean-Paul Belmondo
11 M Emma Raducanu gagne l'US Open
12 F Anne Hidalgo candidate à la présidentielle
13 M Élections législatives en Norvège
15 M L'alliance Aukus prive la France d'un contrat de sous-marins
16 M Premier vol orbital de touristes avec SpaceX
17 F La France rappelle ses ambassadeurs|M Sortie de Squid Game
19 M Éruption du volcan de La Palma aux Canaries|M Élections législatives en Russie
20 M Justin Trudeau gagne les élections au Canada|M Fusillade à l'université de Perm en Russie
25 M Élections législatives en Islande
26 M Élections allemandes : le SPD en tête|M Julian Alaphilippe de nouveau champion du monde|M La Suisse vote le mariage pour tous
28 M Émeute de la prison de Guayaquil en Équateur
29 M Najla Bouden première cheffe du gouvernement en Tunisie
30 F Sarkozy condamné dans l'affaire Bygmalion
# 2021-10
1 M Ouverture de l'Exposition universelle de Dubaï
2 F Premier Paris-Roubaix féminin
3 F Mort de Bernard Tapie|M Révélation des Pandora Papers
4 M Panne mondiale de Facebook|M Fumio Kishida Premier ministre du Japon
5 F Rapport Sauvé sur les abus sexuels dans l'Église
7 M Abdulrazak Gurnah, prix Nobel de littérature
8 M Maria Ressa et Dmitri Mouratov, Nobel de la paix
9 M Démission du chancelier autrichien Sebastian Kurz
10 M La France gagne la Ligue des nations|M Élections législatives en Irak
11 M Alexander Schallenberg chancelier d'Autriche
12 F Mort d'Hubert Germain, dernier compagnon de la Libération
13 M Attaque de Kongsberg en Norvège|M William Shatner dans l'espace
15 F Hommage national à Hubert Germain|M Le député britannique David Amess assassiné
18 M Mort de Colin Powell|F Lancement des États généraux de la Justice
24 M Élection présidentielle en Ouzbékistan
25 M Coup d'État au Soudan
28 M Facebook devient Meta
30 M Sommet du G20 à Rome
31 M Élections législatives au Japon|M Ouverture de la COP26 à Glasgow
# 2021-11
2 M Attentat contre l'hôpital militaire de Kaboul
3 F Mohamed Mbougar Sarr, prix Goncourt
5 M Bousculade mortelle au festival Astroworld|M Explosion d'un camion-citerne à Freetown
7 M Daniel Ortega réélu au Nicaragua
9 M Retour sur Terre de Thomas Pesquet|F Macron annonce de nouveaux réacteurs nucléaires
11 F Hubert Germain inhumé au mont Valérien
13 M Accord de la COP26 à Glasgow
14 M Élections législatives en Argentine|M Élections en Bulgarie
17 F Début des troubles en Guadeloupe|F David Lisnard à la tête des maires de France
19 M Éclipse partielle de Lune
21 M Premier tour de la présidentielle au Chili
24 F Naufrage de migrants dans la Manche|M Magdalena Andersson élue en Suède
25 M Catastrophe minière de Listviajnaïa en Russie
26 M L'OMS nomme le variant Omicron|F Traité du Quirinal entre la France et l'Italie
28 M Xiomara Castro élue au Honduras
29 F Lionel Messi reçoit son 7e Ballon d'or
30 F Joséphine Baker entre au Panthéon|F Éric Zemmour candidat à la présidentielle|M La Barbade devient une république
# 2021-12
4 F Valérie Pécresse investie par Les Républicains|M Adama Barrow réélu en Gambie
6 M Aung San Suu Kyi condamnée en Birmanie
7 M Incendie d'une prison au Burundi
8 M Olaf Scholz chancelier d'Allemagne|F Démission du ministre Alain Griset
10 M Tornades meurtrières aux États-Unis
11 F Diane Leyre élue Miss France
12 F La Nouvelle-Calédonie refuse l'indépendance|M Max Verstappen champion du monde de F1
14 M Explosion d'un camion-citerne à Cap-Haïtien
16 M Le typhon Rai ravage les Philippines
19 M Gabriel Boric élu président du Chili
25 M Lancement du télescope James Webb
26 M Mort de Desmond Tutu
28 M La Russie dissout l'ONG Memorial|F Mort de Grichka Bogdanoff
31 M Mort de Betty White
# 2022-01
1 F La France préside le Conseil de l'UE|F Fin de l'ENA, remplacée par l'INSP
2 M Incendie du Parlement sud-africain|M Démission du Premier ministre soudanais
3 F Mort d'Igor Bogdanoff
5 M Émeutes au Kazakhstan
10 M Quatrième gouvernement de Mark Rutte aux Pays-Bas
13 F Mort du cinéaste Jean-Jacques Beineix
15 M Éruption du Hunga Tonga
16 M Novak Djokovic expulsé d'Australie
18 M Roberta Metsola présidente du Parlement européen
19 F Mort de Gaspard Ulliel
20 M Zara Rutherford boucle son tour du monde en avion
22 M Départ du Convoi de la liberté au Canada
23 F Mort de Thierry Mugler
24 F Entrée en vigueur du passe vaccinal|M Coup d'État au Burkina Faso
29 M Sergio Mattarella réélu en Italie
30 F Taubira en tête de la Primaire populaire|M Nadal gagne l'Open d'Australie|M António Costa gagne les élections au Portugal
# 2022-02
1 M Tentative de coup d'État en Guinée-Bissau
2 M Mort de Monica Vitti|F Le cyclone Batsirai frappe La Réunion
3 M Le chef de l'État islamique tué en Syrie
4 M Ouverture des JO d'hiver de Pékin
5 M Le cyclone Batsirai frappe Madagascar|M Mort du petit Rayan au Maroc
6 M Le Sénégal gagne la Coupe d'Afrique des nations|M 70 ans de règne d'Élisabeth II
8 M Quentin Fillon Maillet champion olympique de biathlon
11 F Victoires de la musique
12 F Le Convoi de la liberté arrive à Paris
13 M Frank-Walter Steinmeier réélu en Allemagne|M Super Bowl : victoire des Rams de Los Angeles
14 F Explosion à Saint-Laurent-de-la-Salanque
15 M Inondations de Petrópolis au Brésil
17 F Annonce du retrait français du Mali
20 M Clôture des JO d'hiver de Pékin
21 M Poutine reconnaît Donetsk et Louhansk|M La Colombie dépénalise l'avortement
24 M La Russie envahit l'Ukraine
25 F César : Illusions perdues, meilleur film
27 M Référendum constitutionnel en Biélorussie
28 M L'Ukraine demande à entrer dans l'UE
# 2022-03
2 M L'ONU condamne l'invasion de l'Ukraine|F Mort de Jean-Pierre Pernaut|F Yvan Colonna agressé en prison
3 F Emmanuel Macron candidat à sa réélection|M La Géorgie et la Moldavie candidates à l'UE
4 M Attentat dans une mosquée de Peshawar|M Ouverture des Jeux paralympiques de Pékin
5 M L'épave de l'Endurance retrouvée en Antarctique
9 M Yoon Suk-yeol élu en Corée du Sud
10 F Sommet européen de Versailles|M Katalin Novák élue présidente de la Hongrie
12 M Serdar Berdimuhamedow élu au Turkménistan
13 M Élections législatives en Colombie
14 F Fin du passe vaccinal et du masque
16 M Séisme au large de Fukushima|M Bombardement du théâtre de Marioupol
18 M Inauguration du pont des Dardanelles en Turquie
19 F Grand Chelem du XV de France|F Federico Martín Aramburú assassiné à Paris
21 M Crash du vol China Eastern 5735|F Mort d'Yvan Colonna
23 M Dennis Sullivan, prix Abel de mathématiques
25 M Mort de Taylor Hawkins
26 M Élections générales à Malte
27 M Oscars : CODA gagne, Will Smith gifle Chris Rock
30 M Découverte d'Earendel, étoile la plus lointaine
31 M Massacre de Moura au Mali
# 2022-04
1 M État d'urgence au Sri Lanka
2 M Découverte du massacre de Boutcha en Ukraine
3 M Viktor Orbán gagne les élections en Hongrie|M Aleksandar Vučić réélu en Serbie
4 M Rapport du GIEC sur les solutions climatiques
6 M Blaise Compaoré condamné pour l'assassinat de Sankara
7 M Ketanji Brown Jackson confirmée à la Cour suprême
8 M Bombardement de la gare de Kramatorsk
10 F Présidentielle : Macron et Le Pen au second tour|M Imran Khan renversé au Pakistan
11 M Inondations meurtrières au KwaZulu-Natal
13 F Mort de Michel Bouquet
14 M Le croiseur russe Moskva coule
19 M José Ramos-Horta élu au Timor oriental
20 F Débat Macron-Le Pen|M La Russie teste son missile Sarmat
24 F Emmanuel Macron réélu|M Élections législatives en Slovénie
25 M Twitter accepte l'offre d'Elon Musk
27 F Hommage national à Michel Bouquet
30 M Éclipse partielle de Soleil
# 2022-05
5 M Le Sinn Féin en tête en Irlande du Nord|F Parution de Guerre, inédit de Céline
6 M Explosion de l'hôtel Saratoga à La Havane
9 M Ferdinand Marcos Jr. élu aux Philippines|M Le Premier ministre sri-lankais démissionne
11 M La journaliste Shireen Abu Akleh tuée à Jénine
12 M Première image du trou noir de la Voie lactée
14 M Eurovision : l'Ukraine gagne|M Fusillade raciste de Buffalo
15 M La Finlande annonce sa candidature à l'OTAN|M Charles de Foucauld canonisé|M Élections législatives au Liban
16 F Élisabeth Borne Première ministre|M Éclipse totale de Lune
17 F Ouverture du Festival de Cannes|M Reddition d'Azovstal à Marioupol
20 F Formation du gouvernement Borne
21 M Anthony Albanese gagne les élections en Australie|F Kylian Mbappé prolonge au PSG
24 M Fusillade dans une école d'Uvalde au Texas
26 M Mort d'Andy Fletcher de Depeche Mode
28 F Sans filtre, Palme d'or à Cannes|F Chaos au Stade de France en Ligue des champions
29 M Premier tour de la présidentielle en Colombie|M Crash d'un avion au Népal
30 M L'UE décide un embargo sur le pétrole russe
# 2022-06
1 M Le Danemark rejoint la défense européenne
2 M Début du jubilé de platine d'Élisabeth II
3 M Déraillement d'un train en Bavière
5 F Rafael Nadal gagne son 14e Roland-Garros|M Massacre dans une église d'Owo au Nigeria|M Explosion d'un dépôt au Bangladesh
8 M Déraillement d'un train en Iran
12 F Premier tour des élections législatives
14 M Fin de la guerre du whisky entre Canada et Danemark
16 M Macron, Scholz et Draghi à Kiev
17 F Mort de Jean-Louis Trintignant|M La Chine lance le porte-avions Fujian
18 F Records de chaleur dans le Sud-Ouest
19 F Macron perd la majorité absolue à l'Assemblée|M Gustavo Petro élu président de la Colombie
22 M Séisme meurtrier en Afghanistan
23 M L'Ukraine et la Moldavie candidates officielles à l'UE
24 M La Cour suprême américaine revient sur l'avortement|M Drame migratoire à Melilla
25 M Attentat à Oslo|M Le Gabon et le Togo entrent au Commonwealth
26 M Sommet du G7 à Elmau
27 M 53 migrants morts dans un camion au Texas|M Frappe sur un centre commercial à Krementchouk
28 F Yaël Braun-Pivet présidente de l'Assemblée
29 F Verdict du procès des attentats du 13-Novembre|M Sommet de l'OTAN à Madrid
# 2022-07
1 M Yaïr Lapid Premier ministre d'Israël|M Mariage pour tous en Suisse|M Départ du Tour de France à Copenhague
3 M Effondrement du glacier de la Marmolada|M Fusillade dans un centre commercial à Copenhague
4 F Remaniement du gouvernement Borne|M Fusillade de Highland Park près de Chicago
5 F Hugo Duminil-Copin, médaille Fields
7 M Boris Johnson annonce sa démission
8 M Assassinat de Shinzō Abe|F Incendie mortel à Bressuire
9 M Sri Lanka : le palais présidentiel envahi
10 M Djokovic gagne Wimbledon
11 M Première image du télescope James Webb
12 F Début des grands feux de forêt en Gironde|M Feu vert à la Croatie dans la zone euro
18 M Droupadi Murmu élue présidente de l'Inde
19 M Le Royaume-Uni dépasse 40 °C pour la première fois
20 M Ranil Wickremesinghe élu au Sri Lanka
21 M Démission de Mario Draghi
22 M Accord sur l'exportation des céréales ukrainiennes
23 M Alerte mondiale de l'OMS sur la variole du singe
24 F Jonas Vingegaard gagne le Tour de France
25 M Référendum constitutionnel en Tunisie
26 M Ouverture du pont de Pelješac en Croatie
27 M Séisme à Luçon aux Philippines
29 M Frappe sur la prison d'Olenivka
31 M Mort du chef d'Al-Qaïda, Ayman al-Zawahiri|M L'Angleterre championne d'Europe féminine
# 2022-08
2 M Nancy Pelosi à Taïwan
5 M Incendie d'un dépôt pétrolier à Matanzas à Cuba
7 M Gustavo Petro investi en Colombie
8 M Perquisition du FBI chez Donald Trump|M Mort d'Olivia Newton-John
10 F Mort du béluga égaré dans la Seine
11 F Mort du dessinateur Sempé
12 M Salman Rushdie poignardé
14 M Incendie d'une église à Gizeh|M Explosion d'un marché à Erevan
15 F Fin du retrait français du Mali|M William Ruto déclaré élu au Kenya
17 M Israël et la Turquie renouent leurs relations
18 F Violente tempête en Corse
20 M Accident de la route meurtrier à Gaziantep|M Darya Douguina tuée à Moscou
23 M L'euro au plus bas depuis vingt ans
24 M Bombardement de la gare de Tchaplyne|M Élections générales en Angola
28 M La Colombie et le Venezuela renouent
30 M Mort de Mikhaïl Gorbatchev|M Le Pakistan sous les eaux
# 2022-09
1 M Cristina Kirchner échappe à un attentat|M L'AIEA inspecte la centrale de Zaporijjia
4 M Le Chili rejette la nouvelle Constitution|M Attaques au couteau en Saskatchewan
5 M Liz Truss élue à la tête des conservateurs
6 M Liz Truss Première ministre du Royaume-Uni
8 M Mort d'Élisabeth II|F Lancement du Conseil national de la refondation
11 M Élections législatives en Suède|M Carlos Alcaraz gagne l'US Open
13 F Mort de Jean-Luc Godard|M Combats entre l'Arménie et l'Azerbaïdjan
15 M Roger Federer annonce sa retraite
16 M Mort de Mahsa Amini, révolte en Iran
17 F La tempête Fiona frappe la Guadeloupe
19 M Obsèques d'Élisabeth II|M Séisme au Mexique
21 M Poutine annonce une mobilisation partielle
23 M Dernier match de Roger Federer
25 M Giorgia Meloni gagne les élections en Italie|M Cuba vote le mariage pour tous
26 M La sonde DART percute un astéroïde|M Sabotage des gazoducs Nord Stream
28 M L'ouragan Ian frappe la Floride
30 M La Russie annexe quatre régions ukrainiennes|M Coup d'État au Burkina Faso
# 2022-10
1 M Bousculade au stade Kanjuruhan en Indonésie
2 M Premier tour de la présidentielle au Brésil
3 M Svante Pääbo, prix Nobel de médecine|M François Legault réélu au Québec
4 F Alain Aspect, prix Nobel de physique
6 F Annie Ernaux, prix Nobel de littérature|M Tuerie dans une crèche en Thaïlande
7 M Nobel de la paix à Alès Bialiatski et Memorial
8 M Explosion sur le pont de Crimée|M Coulée de boue à Las Tejerías au Venezuela
9 M Alexander Van der Bellen réélu en Autriche
10 M Frappes russes massives sur l'Ukraine
11 M Mort d'Angela Lansbury
14 F Meurtre de la petite Lola à Paris|M Explosion dans une mine à Amasra en Turquie|M Mort de Robbie Coltrane
17 F Karim Benzema, Ballon d'or|M Ulf Kristersson Premier ministre de Suède
20 M Démission de Liz Truss
22 M Giorgia Meloni à la tête du gouvernement italien|M Troisième mandat de Xi Jinping à la tête du PC chinois
24 F Premier 49.3 sur le budget 2023
25 M Rishi Sunak Premier ministre du Royaume-Uni|M Éclipse partielle de Soleil
26 F Mort de Pierre Soulages|M Attentat au mausolée de Chiraz en Iran
27 M Elon Musk prend le contrôle de Twitter
28 M Mort de Jerry Lee Lewis
29 M Bousculade d'Halloween à Séoul|M Attentats à Mogadiscio|F Affrontements à Sainte-Soline
30 M Lula élu président du Brésil|M Effondrement du pont de Morvi en Inde
# 2022-11
1 M Netanyahou gagne les élections en Israël|M Élections législatives au Danemark
2 M Accord de paix en Éthiopie|F Hommage national à Pierre Soulages
3 M Imran Khan blessé par balle|F Brigitte Giraud, prix Goncourt
6 M Ouverture de la COP27 en Égypte|M Crash du vol Precision Air 494 en Tanzanie
8 M Élections de mi-mandat aux États-Unis|M Éclipse totale de Lune
9 F Départ de la Route du Rhum à Saint-Malo
11 M L'Ukraine reprend Kherson|M Faillite de la plateforme FTX
13 M Attentat à Istanbul|M Nataša Pirc Musar élue en Slovénie
15 M L'humanité atteint 8 milliards|M Un missile tombe en Pologne|M Sommet du G20 à Bali
16 M Décollage d'Artemis I vers la Lune
19 M Fusillade dans un club LGBT de Colorado Springs|M Élections législatives en Malaisie
20 M Ouverture de la Coupe du monde au Qatar|M Accord de la COP27 sur les pertes climatiques
21 M Séisme de Cianjur en Indonésie
24 M Anwar Ibrahim Premier ministre de Malaisie
27 M Éruption du Mauna Loa à Hawaï
30 M Lancement de ChatGPT|M La baguette au patrimoine de l'UNESCO
# 2022-12
4 M La France bat la Pologne en huitièmes de finale
7 M Pedro Castillo destitué au Pérou|M La Chine allège sa politique zéro Covid
9 F Début de la convention citoyenne sur la fin de vie|M Scandale de corruption au Parlement européen
10 M La France bat l'Angleterre en quart de finale
13 M Percée annoncée dans la fusion nucléaire
14 M La France bat le Maroc et va en finale
16 F Incendie mortel à Vaulx-en-Velin
17 F Indira Ampiot élue Miss France|M Leo Varadkar Premier ministre d'Irlande
18 M L'Argentine bat la France en finale du Mondial
21 M Volodymyr Zelensky à Washington
22 M Tempête historique en Amérique du Nord
23 F Fusillade contre des Kurdes à Paris
28 M Incendie d'un casino à Poipet au Cambodge
29 M Mort de Pelé|M Netanyahou de retour au pouvoir|M Mort de Vivienne Westwood
31 M Mort de Benoît XVI
# 2023-01
1 M Lula investi président du Brésil|M La Croatie adopte l'euro
5 M Obsèques de Benoît XVI|M Arrestation d'Ovidio Guzmán au Mexique
7 M Début des manifestations contre la réforme judiciaire en Israël
8 M Les partisans de Bolsonaro envahissent les institutions à Brasilia
10 F Présentation de la réforme des retraites|M Mort de Jeff Beck
11 F Attaque au couteau à la gare du Nord
15 M Crash du vol Yeti Airlines 691 au Népal
16 M Arrestation du parrain Matteo Messina Denaro|M Mort de Gina Lollobrigida
17 F Mort de sœur André, doyenne de l'humanité
18 M Le ministre ukrainien de l'Intérieur meurt en hélicoptère
19 F Première grande grève contre la réforme des retraites|M Jacinda Ardern annonce sa démission
21 M Fusillade de Monterey Park en Californie
25 M L'Allemagne accepte de livrer des chars Leopard|M Attaque dans des églises d'Algésiras
27 M Attaque contre une synagogue de Jérusalem-Est
28 M Petr Pavel élu président tchèque
29 M Djokovic gagne l'Open d'Australie
30 M Attentat dans une mosquée de Peshawar
# 2023-02
1 M La comète verte au plus près de la Terre
3 M Mort de Paco Rabanne|M L'ancien porte-avions Foch sabordé
4 M Un ballon chinois abattu par les États-Unis
5 M Grammy Awards : record historique de Beyoncé
6 M Séismes dévastateurs en Turquie et en Syrie
8 M Mort de Burt Bacharach
9 M Le Nicaragua expulse 222 prisonniers politiques
10 F Accident de la route de Pierre Palmade|F Victoires de la musique
12 M Níkos Christodoulídis élu à Chypre|M Super Bowl : victoire de Kansas City
13 F Un astéroïde se désintègre au-dessus de la Normandie
15 M Mort de Raquel Welch
20 M Joe Biden en visite surprise à Kiev
21 M Poutine suspend le traité nucléaire New Start
22 F Une professeure tuée à Saint-Jean-de-Luz
24 F César : La Nuit du 12, meilleur film|M Un an de guerre en Ukraine
25 M Bola Tinubu élu président du Nigeria
26 M Naufrage de migrants en Calabre
27 M Accord de Windsor sur l'Irlande du Nord
28 M Catastrophe ferroviaire de Tempé en Grèce
# 2023-03
1 F Mort de Just Fontaine
2 M Võ Văn Thưởng élu président du Viêt Nam
4 M Traité de l'ONU sur la haute mer
5 M Kaja Kallas gagne les élections en Estonie
7 F Mobilisation record contre la réforme des retraites
8 F Hommage national à Gisèle Halimi
9 M Fusillade à Hambourg
10 M Troisième mandat de Xi Jinping|M L'Iran et l'Arabie saoudite renouent|M Faillite de la Silicon Valley Bank
12 M Oscars : Everything Everywhere All at Once
14 M Sortie de GPT-4|M Un drone américain heurté par un avion russe
16 F Le 49.3 pour la réforme des retraites
17 M Mandat d'arrêt international contre Poutine
18 M Séisme en Équateur|M L'Irlande gagne le Tournoi des Six Nations
19 M UBS rachète Crédit suisse
20 F Motion de censure rejetée à neuf voix près|M Xi Jinping à Moscou
21 M Séisme en Afghanistan et au Pakistan
23 F Neuvième journée contre la réforme des retraites
25 F Violents affrontements à Sainte-Soline
27 M Fusillade dans une école de Nashville
28 M Incendie dans un centre de migrants à Ciudad Juárez
30 M Donald Trump inculpé à New York
# 2023-04
2 F Paris vote contre les trottinettes en libre-service|M Élections législatives en Finlande|M Jakov Milatović élu au Monténégro
4 M La Finlande entre dans l'OTAN|M Donald Trump comparaît au tribunal
5 M Heurts dans la mosquée al-Aqsa
8 M Manœuvres chinoises autour de Taïwan
9 F Effondrement d'un immeuble rue de Tivoli à Marseille
10 M Fuite de documents secrets du Pentagone|M Fusillade de Louisville
11 M Frappe meurtrière de la junte birmane
14 F Le Conseil constitutionnel valide la réforme des retraites|M Lancement de la sonde Juice vers Jupiter
15 M La guerre éclate au Soudan|M L'Allemagne ferme ses derniers réacteurs nucléaires
19 M Bousculade mortelle à Sanaa
20 M Premier vol du Starship, qui explose|M Éclipse hybride de Soleil
24 F Début de l'opération Wuambushu à Mayotte
25 M Mort de Harry Belafonte
30 M Santiago Peña élu président du Paraguay|M Ding Liren champion du monde d'échecs
# 2023-05
2 M Début de la grève des scénaristes à Hollywood
3 M Fusillade dans une école de Belgrade
4 M Deuxième fusillade en Serbie
5 M L'OMS lève l'urgence mondiale du Covid-19|M Séisme au Japon
6 M Couronnement de Charles III
7 M L'extrême droite en tête de l'élection constituante au Chili
9 M Fusillade à Djerba en Tunisie
13 M Eurovision : Loreen gagne pour la Suède
14 M Élections en Turquie : Erdoğan en ballottage|M L'opposition gagne en Thaïlande
16 F Ouverture du Festival de Cannes
19 M Sommet du G7 à Hiroshima
21 M Élections législatives en Grèce
24 M Mort de Tina Turner
25 F Mort de Jean-Louis Murat
27 F Anatomie d'une chute, Palme d'or à Cannes|F Le PSG champion de France
28 M Erdoğan réélu en Turquie
31 M Edgars Rinkēvičs élu président de la Lettonie
# 2023-06
1 M Émeutes au Sénégal après la condamnation de Sonko
2 M Catastrophe ferroviaire d'Odisha en Inde
4 M Grande manifestation de l'opposition en Pologne
6 M Destruction du barrage de Kakhovka|M Mort de l'artiste Françoise Gilot
8 F Attaque au couteau dans un parc d'Annecy|F Ouverture de l'Armada de Rouen
10 M Manchester City gagne la Ligue des champions
11 F Djokovic gagne Roland-Garros, son 23e grand titre
12 M Mort de Silvio Berlusconi
13 M Mort de Cormac McCarthy
14 M Naufrage de Pylos en Grèce
16 F Séisme en Charente-Maritime|M Attaque d'une école à Mpondwe en Ouganda
18 M Disparition du sous-marin Titan près du Titanic
21 F Explosion rue Saint-Jacques à Paris
22 F Sommet de Paris pour un pacte financier mondial|M Le Titan retrouvé détruit
23 M Rébellion du groupe Wagner en Russie
25 M Kyriákos Mitsotákis gagne les élections en Grèce
27 F Mort de Nahel à Nanterre, début des émeutes
29 M La Cour suprême américaine limite la discrimination positive
# 2023-07
1 F Obsèques de Nahel à Nanterre
4 M Journée la plus chaude jamais mesurée
5 F Dernier vol d'Ariane 5|M Lancement de Threads
7 M Les États-Unis détruisent leurs dernières armes chimiques
8 F Disparition du petit Émile au Vernet
9 M Chavkat Mirziyoyev réélu en Ouzbékistan
11 F Mort de Milan Kundera|M Sommet de l'OTAN à Vilnius
14 M Les acteurs d'Hollywood en grève
16 F Mort de Jane Birkin|M Carlos Alcaraz gagne Wimbledon
17 M Attaque du pont de Crimée|M La Russie quitte l'accord sur les céréales
20 F Remaniement du gouvernement Borne|M Début de la Coupe du monde féminine de football
21 M Barbie et Oppenheimer au cinéma|M Mort de Tony Bennett
23 M Élections générales en Espagne|M Rhodes évacuée à cause des incendies|F Jonas Vingegaard gagne le Tour de France
24 M Twitter devient X
26 M Coup d'État au Niger|M Mort de Sinéad O'Connor
30 M Attentat à Khar au Pakistan
# 2023-08
1 M Journées mondiales de la jeunesse à Lisbonne
5 F Mort d'Hélène Carrère d'Encausse|M Imran Khan emprisonné
6 M Déraillement d'un train au Pakistan
8 M Incendies dévastateurs à Maui|M Sommet sur l'Amazonie à Belém
9 F Incendie d'un gîte à Wintzenheim|M Fernando Villavicencio assassiné en Équateur
11 M La Russie lance la sonde Luna 25
14 M Explosion d'une station-service au Daghestan
15 F Mort de Gérard Leclerc dans un accident d'avion
18 M Sommet États-Unis-Japon-Corée du Sud à Camp David
19 M La sonde russe Luna 25 s'écrase sur la Lune
20 M L'Espagne championne du monde féminine|M Bernardo Arévalo élu au Guatemala
22 M Srettha Thavisin Premier ministre de Thaïlande|M Sommet des BRICS à Johannesbourg
23 M Mort d'Evgueni Prigojine|M L'Inde se pose près du pôle Sud de la Lune
24 M Photo judiciaire de Donald Trump en Géorgie|M Rejet des eaux de Fukushima
27 F L'abaya interdite à l'école
30 M Coup d'État au Gabon
31 M Incendie d'un immeuble à Johannesbourg
# 2023-09
1 M Tharman Shanmugaratnam élu à Singapour
8 M Séisme meurtrier au Maroc|F Ouverture de la Coupe du monde de rugby
9 M Sommet du G20 à New Delhi
10 M Novak Djokovic gagne l'US Open
11 M Inondations dévastatrices à Derna en Libye
12 M Incendie d'un immeuble à Hanoï
14 M Vague d'arrivées de migrants à Lampedusa
16 M Le Mali, le Niger et le Burkina Faso s'allient
19 M L'Azerbaïdjan attaque le Haut-Karabagh
20 F Visite d'État de Charles III
22 F Le pape François à Marseille
24 F Élections sénatoriales|M Un échantillon de l'astéroïde Bénou revient sur Terre|M Macron annonce le retrait du Niger
25 M Explosion d'un dépôt de carburant au Haut-Karabagh
26 M Incendie d'une salle de mariage en Irak
27 M Mort de Michael Gambon
28 M Fin annoncée de la république d'Artsakh|M Double fusillade à Rotterdam
29 M Attentat à Mastung au Pakistan|M Mort de Dianne Feinstein
30 M Robert Fico gagne les élections en Slovaquie|M Mohamed Muizzu élu aux Maldives
# 2023-10
1 M Attentat-suicide à Ankara|M Marche de l'opposition à Varsovie
2 M Nobel de médecine pour les vaccins à ARN messager
3 M Anne L'Huillier et Pierre Agostini, Nobel de physique|M Accident de bus à Venise|M Kevin McCarthy destitué aux États-Unis
4 M Prix Nobel de chimie pour les boîtes quantiques
5 M Jon Fosse, prix Nobel de littérature
6 M Narges Mohammadi, prix Nobel de la paix
7 M Attaque du Hamas contre Israël|M Séismes à Hérat en Afghanistan
8 M Élections législatives au Luxembourg
9 M Claudia Goldin, prix Nobel d'économie
13 F Dominique Bernard assassiné au lycée d'Arras|M La NASA lance la sonde Psyché
14 M L'Australie dit non à la Voix aborigène|M Éclipse annulaire de Soleil
15 F L'Afrique du Sud élimine le XV de France|M L'opposition gagne en Pologne|M Daniel Noboa élu en Équateur
16 M Attentat à Bruxelles
17 M Explosion à l'hôpital al-Ahli de Gaza
18 M Joe Biden en Israël
19 M Prix Sakharov à Mahsa Amini
22 M Premier tour de la présidentielle en Argentine
25 M L'ouragan Otis frappe Acapulco|M Fusillade à Lewiston dans le Maine
27 M L'ONU demande une trêve humanitaire à Gaza
28 F L'Afrique du Sud championne du monde de rugby|M Mort de Matthew Perry|M Explosion d'une mine au Kazakhstan
30 F Lionel Messi reçoit son 8e Ballon d'or
# 2023-11
1 F Ouverture de la Cité de la langue française
2 F Tempête Ciarán|M Now and Then, dernière chanson des Beatles
3 M Séisme au Népal
4 F Tempête Domingos
6 F Procès d'Éric Dupond-Moretti
7 F Jean-Baptiste Andrea, prix Goncourt|M Démission d'António Costa au Portugal
9 M Première transplantation d'un œil entier
10 M Premier vol du bombardier B-21
12 F Grande marche contre l'antisémitisme
14 M Joseph Boakai élu président du Liberia|M L'armée malienne prend Kidal
16 M Andry Rajoelina réélu à Madagascar|M Pedro Sánchez reconduit en Espagne
17 M Sam Altman renvoyé d'OpenAI|M Luc Frieden Premier ministre du Luxembourg
19 M Javier Milei élu président de l'Argentine|F Mort de Thomas à Crépol
22 M Geert Wilders gagne les élections aux Pays-Bas
23 M Émeutes à Dublin
24 M Trêve à Gaza et premières libérations d'otages
25 F Mort de Gérard Collomb
26 F La France gagne l'Eurovision Junior à Nice
27 F Procès d'Olivier Dussopt
29 M Mort d'Henry Kissinger
30 M Ouverture de la COP28 à Dubaï|M Mort de Shane MacGowan
# 2023-12
2 F Attentat du pont de Bir-Hakeim à Paris
3 M Référendum au Venezuela sur l'Essequibo|M Éruption du Marapi en Indonésie
8 M Accord européen sur l'intelligence artificielle|M Mort de Ryan O'Neal
10 M Javier Milei investi en Argentine
11 M Donald Tusk élu Premier ministre de Pologne|F Rejet surprise de la loi immigration
13 M Accord de la COP28 sur les énergies fossiles
14 M L'UE ouvre les négociations avec l'Ukraine
15 F Mort de Guy Marchand
16 F Ève Gilles élue Miss France
17 M Le Chili rejette une seconde Constitution|M Élections législatives en Serbie
18 M Le pape autorise la bénédiction des couples de même sexe|M Séisme dans le Gansu en Chine
19 F Adoption de la loi immigration
20 M Félix Tshisekedi réélu en RD Congo|F Démission d'Aurélien Rousseau
21 M Fusillade à l'université de Prague
22 M Résolution de l'ONU sur l'aide à Gaza
27 F Mort de Jacques Delors
29 M Frappes russes massives sur l'Ukraine
31 M Margrethe II de Danemark annonce son abdication
# 2024-01
1 M Séisme de la péninsule de Noto au Japon|M Fin de la république du Haut-Karabagh
2 M Collision d'avions à l'aéroport de Tokyo-Haneda
3 M Attentat de Kerman en Iran
5 F Hommage national à Jacques Delors
7 M Élections législatives au Bangladesh|F Départ de l'Arkéa Ultim Challenge à Brest
8 F Démission d'Élisabeth Borne
9 F Gabriel Attal Premier ministre|M Violences des gangs en Équateur
11 F Formation du gouvernement Attal
12 M Frappes américaines et britanniques au Yémen
13 M Lai Ching-te élu président de Taïwan
14 M Frederik X devient roi du Danemark
15 F Le cyclone Belal frappe La Réunion
16 M L'Iran frappe le Pakistan
18 F Début du mouvement des agriculteurs
19 M Le Japon se pose sur la Lune
22 M Séisme au Xinjiang en Chine
24 M Crash d'un Il-76 russe près de Belgorod
25 F La loi immigration largement censurée|M Fin de mission de l'hélicoptère martien Ingenuity
26 M La Cour de justice se prononce sur Gaza
28 M Premier tour de la présidentielle en Finlande
31 M Échange de prisonniers entre la Russie et l'Ukraine
# 2024-02
1 M L'UE débloque 50 milliards pour l'Ukraine
4 M Nayib Bukele réélu au Salvador
7 F Hommage aux victimes françaises du 7 Octobre|M Ilham Aliyev réélu en Azerbaïdjan
8 M Élections législatives au Pakistan
9 F Mort de Robert Badinter|F Victoires de la musique
10 M Démission de la présidente hongroise Katalin Novák
11 M Alexander Stubb élu président de la Finlande|M Super Bowl : victoire de Kansas City
14 F Hommage national à Robert Badinter|M Prabowo Subianto élu en Indonésie
15 M La Grèce adopte le mariage pour tous
16 M Mort d'Alexeï Navalny
17 M L'Ukraine se retire d'Avdiïvka
21 F Missak et Mélinée Manouchian au Panthéon
22 M Premier alunissage d'une sonde privée
23 F César : Anatomie d'une chute, meilleur film
24 F Emmanuel Macron chahuté au Salon de l'agriculture
26 M Tamás Sulyok élu président de la Hongrie
29 M Drame lors d'une distribution d'aide à Gaza
# 2024-03
1 M Funérailles d'Alexeï Navalny|M Élections législatives en Iran
4 F L'IVG inscrite dans la Constitution
7 M La Suède entre dans l'OTAN
8 M L'Irlande rejette deux référendums|M Mort annoncée d'Akira Toriyama
9 M Asif Ali Zardari élu au Pakistan
10 M Oscars : Oppenheimer triomphe|F Tempête Monica meurtrière dans le Sud|M Élections législatives au Portugal
17 M Vladimir Poutine réélu
20 F Hommage national à Philippe de Gaulle
21 M Démission du président vietnamien
22 M Attentat du Crocus City Hall près de Moscou|M Kate Middleton annonce son cancer
24 M Bassirou Diomaye Faye élu au Sénégal
25 M L'ONU demande un cessez-le-feu à Gaza
26 M Effondrement du pont de Baltimore
30 F Des ossements du petit Émile retrouvés
31 M La Bulgarie et la Roumanie dans Schengen|M Élections municipales en Turquie
# 2024-04
1 M Frappe sur le consulat iranien à Damas|M Des humanitaires de World Central Kitchen tués à Gaza
3 M Séisme à Hualien à Taïwan
5 M Le Mexique rompt avec l'Équateur
6 M Peter Pellegrini élu en Slovaquie
7 M Naufrage d'un ferry au Mozambique
8 M Éclipse totale de Soleil en Amérique du Nord
9 M Simon Harris Premier ministre d'Irlande
10 M L'opposition gagne les élections en Corée du Sud
13 M L'Iran attaque Israël|M Attaque au couteau dans un centre commercial de Sydney
15 F Hommage national à Maryse Condé
16 M Incendie de la Bourse de Copenhague|M Découverte du trou noir Gaia BH3
17 M Élections législatives en Croatie
19 M Riposte israélienne en Iran
21 M Élections au Pays basque espagnol
24 M Les États-Unis débloquent l'aide à l'Ukraine
25 M Premier vol de l'hélicoptère Racer|M Inondations meurtrières en Tanzanie
28 F Le PSG champion de France
30 F Mort de Paul Auster
# 2024-05
1 M Effondrement d'une autoroute à Meizhou en Chine
3 F Sciences Po Paris évacuée
5 M Inondations dans le sud du Brésil|M José Raúl Mulino élu au Panama
6 F Mort de Bernard Pivot|F Xi Jinping en visite d'État|M Mahamat Idriss Déby élu au Tchad
8 F La flamme olympique arrive à Marseille
10 M Aurores boréales exceptionnelles|M Offensive russe vers Kharkiv
11 M Eurovision : Nemo gagne pour la Suisse
13 F Émeutes en Nouvelle-Calédonie
14 F Évasion meurtrière de Mohamed Amra|F Ouverture du Festival de Cannes
15 M Robert Fico blessé par balles
17 F La synagogue de Rouen incendiée
19 M Mort du président iranien Ebrahim Raïssi
21 M Fortes turbulences sur un vol Singapore Airlines
22 M Tô Lâm président du Viêt Nam|M Rishi Sunak convoque des élections anticipées
24 M Glissement de terrain en Papouasie-Nouvelle-Guinée
25 F Anora, Palme d'or à Cannes
26 M Gitanas Nausėda réélu en Lituanie
28 M L'Espagne, l'Irlande et la Norvège reconnaissent la Palestine
29 M Élections générales en Afrique du Sud
30 M Donald Trump reconnu coupable à New York
# 2024-06
1 M Le Real Madrid gagne la Ligue des champions|M Halla Tómasdóttir élue en Islande
2 M Claudia Sheinbaum élue présidente du Mexique|M La sonde Chang'e 6 sur la face cachée de la Lune
4 M Narendra Modi gagne les élections en Inde
5 M Premier vol habité du Starliner de Boeing
6 F 80 ans du Débarquement
9 F Macron dissout l'Assemblée nationale|F Le RN gagne les élections européennes|F Carlos Alcaraz gagne Roland-Garros
10 M Le vice-président du Malawi meurt en avion
11 F Mort de Françoise Hardy
12 M Incendie d'un immeuble au Koweït
14 M Début de l'Euro 2024|M Cyril Ramaphosa réélu en Afrique du Sud
17 M Accident ferroviaire au Bengale en Inde
18 F Mort d'Anouk Aimée
20 M Mort de Donald Sutherland
21 F Crue torrentielle à La Bérarde
23 M Attentats au Daghestan
24 F La ligne 14 du métro prolongée jusqu'à Orly|M Incendie d'une usine de batteries à Hwaseong
25 M Libération de Julian Assange|M Manifestations meurtrières au Kenya
26 M Tentative de coup d'État en Bolivie
27 M Débat Biden-Trump
28 M Premier tour de la présidentielle en Iran
29 M Mohamed Ould Ghazouani réélu en Mauritanie
30 F Premier tour des législatives anticipées
# 2024-07
2 M Bousculade meurtrière de Hathras en Inde|M Dick Schoof Premier ministre des Pays-Bas
4 M Les travaillistes gagnent au Royaume-Uni
5 M Keir Starmer Premier ministre britannique|M Massoud Pezechkian élu président de l'Iran
7 F Législatives : le Nouveau Front populaire en tête
8 M Un hôpital pour enfants frappé à Kiev
9 F Premier vol d'Ariane 6|M Sommet de l'OTAN à Washington
13 M Tentative d'assassinat de Donald Trump
14 M L'Espagne championne d'Europe de football|M Carlos Alcaraz gagne Wimbledon
15 M Paul Kagame réélu au Rwanda
16 F Démission du gouvernement Attal
18 F Incendie mortel à Nice|F Yaël Braun-Pivet réélue à l'Assemblée
19 M Panne informatique mondiale CrowdStrike
21 M Joe Biden renonce à se représenter|F Tadej Pogačar gagne le Tour de France à Nice
22 M Glissements de terrain en Éthiopie
24 M Crash d'un avion à Katmandou
26 F Ouverture des Jeux olympiques de Paris|F Sabotages sur les lignes TGV
27 F Le rugby à 7 champion olympique avec Dupont|M Une frappe tue des enfants à Majdal Shams
28 F Premier titre olympique de Léon Marchand|M Nicolás Maduro proclamé réélu au Venezuela
29 M Attaque au couteau à Southport
30 M Glissements de terrain au Kerala en Inde
31 M Ismaïl Haniyeh tué à Téhéran|F Doublé olympique de Léon Marchand
# 2024-08
1 M Grand échange de prisonniers entre la Russie et l'Occident
2 F Teddy Riner et Léon Marchand en or
3 F Le judo français en or par équipe
4 F Novak Djokovic champion olympique
5 M Sheikh Hasina fuit le Bangladesh|F Record du monde d'Armand Duplantis aux JO
6 M L'Ukraine entre dans la région russe de Koursk
8 M Muhammad Yunus à la tête du Bangladesh
9 M Crash du vol Voepass au Brésil
10 F Les Américains battent les Bleus en finale de basket
11 F Clôture des Jeux olympiques de Paris
14 M Alerte mondiale de l'OMS sur le mpox|F Collision de deux Rafale
16 M Paetongtarn Shinawatra Première ministre de Thaïlande
18 F Mort d'Alain Delon
19 M Naufrage du yacht Bayesian en Sicile
23 M Attentat de Solingen en Allemagne
24 F Pavel Durov arrêté au Bourget|F Attentat contre la synagogue de La Grande-Motte
28 F Ouverture des Jeux paralympiques de Paris
# 2024-09
1 M Élections en Saxe et en Thuringe
2 F Début du procès des viols de Mazan
3 F Naufrage de migrants dans la Manche|M Frappe russe sur Poltava
5 F Michel Barnier Premier ministre
7 M Abdelmadjid Tebboune réélu en Algérie|M Le typhon Yagi frappe le Viêt Nam
8 F Clôture des Jeux paralympiques de Paris
10 M Débat Trump-Harris
12 M Première sortie spatiale privée
15 M Deuxième tentative d'assassinat contre Trump|M Inondations en Europe centrale
17 M Explosion des bipeurs du Hezbollah au Liban
20 F Meurtre de Philippine
21 F Formation du gouvernement Barnier|M Anura Kumara Dissanayake élu au Sri Lanka
23 M Bombardements israéliens massifs au Liban
26 M L'ouragan Helene frappe la Floride
27 M Hassan Nasrallah tué à Beyrouth|M Mort de Maggie Smith
29 M Le FPÖ en tête des élections en Autriche
30 M Le Royaume-Uni ferme sa dernière centrale à charbon
# 2024-10
1 M L'Iran tire des missiles sur Israël|M Mark Rutte à la tête de l'OTAN|M Shigeru Ishiba Premier ministre du Japon
3 F Fin de la chasse à la Chouette d'or|M Naufrage sur le lac Kivu
4 F Sommet de la francophonie à Villers-Cotterêts|F Mort de Michel Blanc
6 M Kaïs Saïed réélu en Tunisie
7 M Victor Ambros et Gary Ruvkun, Nobel de médecine
8 M Nobel de physique aux pionniers de l'IA
9 M L'ouragan Milton frappe la Floride|M Nobel de chimie pour les protéines
10 M Han Kang, prix Nobel de littérature
11 M Nihon Hidankyo, prix Nobel de la paix
13 M SpaceX rattrape le propulseur de Starship
14 M Prix Nobel d'économie sur les inégalités entre pays
16 M Yahya Sinouar tué à Gaza|M Mort de Liam Payne
18 M Panne générale d'électricité à Cuba
20 M Référendum européen en Moldavie
23 M Attentat contre Turkish Aerospace à Ankara
26 M Israël frappe l'Iran|M Élections contestées en Géorgie
27 M Élections législatives au Japon
28 F Rodri, Ballon d'or
29 M Inondations dévastatrices à Valence
# 2024-11
1 M Effondrement à la gare de Novi Sad en Serbie
3 M Maia Sandu réélue en Moldavie|M Mort de Quincy Jones
4 F Kamel Daoud, prix Goncourt
5 M Donald Trump élu président des États-Unis
6 M La coalition allemande éclate
10 F Départ du Vendée Globe|M Élections législatives à Maurice
11 M Attaque à la voiture à Zhuhai en Chine|M Ouverture de la COP29 à Bakou
14 M Élections législatives au Sri Lanka
15 M Manifestations en Abkhazie
16 M Boualem Sansal arrêté à Alger
17 M Élections législatives au Sénégal
20 F Pierre Palmade condamné
21 M Mandat d'arrêt international contre Netanyahou
24 M Premier tour surprise en Roumanie|M Yamandú Orsi élu en Uruguay
27 M Cessez-le-feu entre Israël et le Hezbollah|M Netumbo Nandi-Ndaitwah élue en Namibie
29 M Élections législatives en Irlande
30 M Les rebelles syriens prennent Alep
# 2024-12
1 M Bousculade au stade de N'Zérékoré en Guinée|F Mort de Niels Arestrup
3 M Loi martiale éphémère en Corée du Sud
4 F Le gouvernement Barnier renversé|M Le patron de UnitedHealthcare abattu
6 M La présidentielle roumaine annulée|M Accord UE-Mercosur
7 F Réouverture de Notre-Dame de Paris|M John Mahama élu au Ghana
8 M Chute de Bachar el-Assad en Syrie
9 M Arrestation de Luigi Mangione
13 F François Bayrou Premier ministre
14 F Le cyclone Chido dévaste Mayotte|F Angélique Angarni-Filopon élue Miss France
17 M Séisme au Vanuatu
18 F Condamnation définitive de Sarkozy dans l'affaire des écoutes
19 F Verdict du procès des viols de Mazan
20 M Attaque du marché de Noël de Magdebourg|F Verdict du procès Samuel Paty
21 F L'EPR de Flamanville raccordé au réseau
23 F Formation du gouvernement Bayrou|F Deuil national pour Mayotte
24 M La sonde Parker frôle le Soleil|M Ouverture du Jubilé à Rome
25 M Crash d'un avion d'Azerbaijan Airlines
26 M Mort de l'ancien Premier ministre indien Manmohan Singh
29 M Crash du vol Jeju Air en Corée du Sud|M Mort de Jimmy Carter
# 2025-01
1 M Attentat de La Nouvelle-Orléans|M Fin du transit de gaz russe par l'Ukraine
5 F Fermeture du Marineland d'Antibes
7 F Mort de Jean-Marie Le Pen|M Grands incendies à Los Angeles|M Séisme au Tibet
9 M Joseph Aoun élu président du Liban
11 F Collision de tramways à Strasbourg
12 M Zoran Milanović réélu en Croatie
13 M Début de la Kumbh Mela en Inde
14 F Charlie Dalin gagne le Vendée Globe
15 M Accord de cessez-le-feu à Gaza|M Arrestation du président sud-coréen
16 M Mort annoncée de David Lynch|F Le gouvernement Bayrou échappe à la censure
19 M Début de la trêve à Gaza
20 M Seconde investiture de Donald Trump|F Mort de Bertrand Blier
21 M Incendie d'un hôtel à Kartalkaya en Turquie
23 M Premiers mariages homosexuels en Thaïlande
26 M Alexandre Loukachenko réélu en Biélorussie
27 M DeepSeek fait trembler la Bourse|M Le M23 prend Goma
29 M Collision aérienne à Washington|M Bousculade à la Kumbh Mela
30 M Mort de Marianne Faithfull
# 2025-02
2 M Grammy Awards : Beyoncé, album de l'année
3 M Bart De Wever Premier ministre de Belgique
4 M Fusillade d'Örebro en Suède
6 F Le budget 2025 adopté
7 F Meurtre de Louise à Épinay-sur-Orge
9 M Super Bowl : victoire de Philadelphie|M Élections en Équateur et au Kosovo
10 F Sommet sur l'intelligence artificielle à Paris
12 M Trump et Poutine se parlent au téléphone|F Attaque à la grenade à Grenoble
13 M Attaque à la voiture à Munich
14 F Victoires de la musique
15 M Attentat de Villach en Autriche
16 M Le M23 prend Bukavu
18 M Jair Bolsonaro inculpé
19 F Richard Ferrand au Conseil constitutionnel
22 F Attentat au couteau à Mulhouse
23 M Friedrich Merz gagne les élections allemandes|M 100e victoire de Mikaela Shiffrin
26 M Gene Hackman retrouvé mort
28 M Vif affrontement entre Trump et Zelensky|F Le cyclone Garance frappe La Réunion|F C8 et NRJ 12 quittent la TNT
# 2025-03
2 M Oscars : Anora, meilleur film|M La sonde Blue Ghost se pose sur la Lune
3 M Christian Stocker chancelier d'Autriche|M Les États-Unis suspendent leur aide à l'Ukraine
7 F Une bombe de 1944 paralyse la gare du Nord
9 M Mark Carney élu à la tête des libéraux canadiens
10 M Collision de navires en mer du Nord
11 M Arrestation de Rodrigo Duterte|M Prise d'otages d'un train au Pakistan|M Élections au Groenland
14 M Mark Carney Premier ministre du Canada
15 F Le XV de France gagne le Tournoi des Six Nations|M Frappes américaines contre les Houthis
16 M Incendie d'une discothèque à Kočani|F Mort d'Émilie Dequenne
18 M Israël rompt la trêve à Gaza|M Retour des astronautes bloqués dans l'ISS
19 M Arrestation du maire d'Istanbul
20 M Kirsty Coventry élue présidente du CIO
21 M Incendies géants en Corée du Sud
24 M Scandale du groupe Signal à la Maison-Blanche
26 M Masaki Kashiwara, prix Abel de mathématiques
27 M Naufrage d'un sous-marin touristique à Hurghada
28 M Séisme en Birmanie et en Thaïlande
29 M Éclipse partielle de Soleil
31 F Marine Le Pen condamnée et inéligible
# 2025-04
1 M Mort de Val Kilmer|M Discours record de Cory Booker au Sénat
2 M Trump annonce des droits de douane mondiaux
4 M Le président sud-coréen destitué|M Les Bourses s'effondrent
5 F Le PSG champion de France
7 M Annonce de la renaissance du loup géant
8 M Effondrement d'une discothèque à Saint-Domingue
9 M Trump suspend une partie des droits de douane
12 M Brice Oligui Nguema élu au Gabon
13 M Ouverture de l'Exposition universelle d'Osaka|M Mort de Mario Vargas Llosa|M Daniel Noboa réélu en Équateur
14 M Katy Perry dans l'espace
21 M Mort du pape François
22 M Attentat de Pahalgam au Cachemire
24 F Attaque au couteau dans un lycée de Nantes
25 F Aboubakar Cissé tué dans une mosquée du Gard
26 M Funérailles du pape François|M Explosion au port de Bandar Abbas|M Attaque à la voiture à Vancouver
28 M Panne d'électricité géante en Espagne et au Portugal|M Élections fédérales au Canada
30 M Accord États-Unis-Ukraine sur les minerais
# 2025-05
3 M Anthony Albanese réélu en Australie|M Concert géant de Lady Gaga à Copacabana
4 M Premier tour de la présidentielle en Roumanie
6 M Friedrich Merz chancelier d'Allemagne
7 M Affrontement entre l'Inde et le Pakistan
8 M Léon XIV élu pape|F 80 ans de la victoire de 1945
9 F Traité de Nancy avec la Pologne
10 M Cessez-le-feu entre l'Inde et le Pakistan
11 M Élections législatives en Albanie
12 M Le PKK annonce sa dissolution
13 F Gérard Depardieu condamné|F Ouverture du Festival de Cannes|M Mort de José Mujica
17 M Eurovision : JJ gagne pour l'Autriche|M Un voilier mexicain heurte le pont de Brooklyn
18 M Nicușor Dan élu président de la Roumanie|M Messe d'inauguration de Léon XIV
20 F Inondations meurtrières dans le Var
21 M Deux employés de l'ambassade d'Israël tués à Washington
23 M Mort de Sebastião Salgado
24 F Un simple accident, Palme d'or à Cannes|F Panne d'électricité pendant le Festival de Cannes
27 F L'Assemblée vote l'aide à mourir
28 M Un glacier détruit le village suisse de Blatten
31 M Le PSG gagne la Ligue des champions
# 2025-06
1 M Attaque ukrainienne contre les bombardiers russes|M Karol Nawrocki élu en Pologne
2 F Dreyfus élevé au rang de général par l'Assemblée
3 M Lee Jae-myung élu en Corée du Sud
5 M Sortie de la Nintendo Switch 2|M Rupture entre Trump et Elon Musk
8 F Carlos Alcaraz gagne une finale historique à Roland-Garros
9 F Conférence de l'ONU sur l'océan à Nice
10 F Une surveillante tuée dans un collège de Nogent|M Fusillade dans un lycée de Graz
11 M Mort de Brian Wilson
12 M Crash du vol Air India 171
13 M Israël attaque l'Iran
14 M Une élue assassinée dans le Minnesota
15 M Sommet du G7 au Canada
20 M Sortie de KPop Demon Hunters
21 M Accident de montgolfière au Brésil
22 M Les États-Unis frappent les sites nucléaires iraniens
24 M Cessez-le-feu entre l'Iran et Israël|M Zohran Mamdani gagne la primaire à New York
25 M Sommet de l'OTAN à La Haye
27 M Mariage de Jeff Bezos à Venise
30 F Fortes chaleurs sur toute la France
# 2025-07
1 F Alerte rouge canicule à Paris|M La Première ministre thaïlandaise suspendue
3 M Mort du footballeur Diogo Jota|F Grève des contrôleurs aériens
4 M Inondations meurtrières au Texas|M Trump signe sa grande loi budgétaire
5 F La baignade dans la Seine rouvre à Paris|F Départ du Tour de France à Lille|M Dernier concert de Black Sabbath
8 F Adoption de la loi Duplomb|F Incendie aux portes de Marseille
12 F Accord de Bougival sur la Nouvelle-Calédonie
13 M Jannik Sinner gagne Wimbledon|M Chelsea bat le PSG en finale du Mondial des clubs
14 F Mort de Thierry Ardisson
16 M Incendie d'un centre commercial à Kout en Irak
17 F La France quitte ses dernières bases au Sénégal|M Ioulia Svyrydenko Première ministre d'Ukraine
20 M Élections à la Chambre haute au Japon
21 M Un avion militaire s'écrase sur une école à Dacca
22 M Mort d'Ozzy Osbourne|M Les États-Unis quittent à nouveau l'UNESCO
24 F Macron annonce la reconnaissance de la Palestine|M Combats entre la Thaïlande et le Cambodge|M Crash d'un avion en Sibérie
27 F Tadej Pogačar gagne son 4e Tour de France|M Accord commercial entre l'UE et les États-Unis|M L'Angleterre championne d'Europe féminine
28 F Incendie d'un gîte en Charente
29 M Séisme géant au Kamtchatka
# 2025-08
3 F Pauline Ferrand-Prévot gagne le Tour de France Femmes
5 F Incendie géant dans les Corbières
7 F La loi Duplomb partiellement censurée|M Sortie de GPT-5
8 M Accord entre l'Arménie et l'Azerbaïdjan à Washington
10 M Anas al-Sharif et d'autres journalistes tués à Gaza
14 M Inondations meurtrières au Pakistan
15 M Sommet Trump-Poutine en Alaska
17 M Élections générales en Bolivie
18 M Zelensky et les Européens à la Maison-Blanche|F Mort en direct du streamer Jean Pormanove
22 M L'ONU déclare la famine à Gaza
25 F Bayrou annonce un vote de confiance
26 M Taylor Swift annonce ses fiançailles
27 M Fusillade dans une école de Minneapolis
28 M Frappes russes massives sur Kiev
31 M Séisme meurtrier en Afghanistan|M Sommet de Shanghai à Tianjin
# 2025-09
1 F Lancement de la chaîne Novo 19
3 M Accident du funiculaire de Lisbonne|M Grand défilé militaire à Pékin
4 M Mort de Giorgio Armani
5 M Anutin Charnvirakul Premier ministre de Thaïlande
7 M Éclipse totale de Lune|M Carlos Alcaraz gagne l'US Open
8 F Chute du gouvernement Bayrou|M Révolte de la jeunesse au Népal
9 F Sébastien Lecornu Premier ministre|M Israël frappe le Qatar
10 F Mouvement Bloquons tout|M Assassinat de Charlie Kirk|M Des drones russes en Pologne
11 M Jair Bolsonaro condamné à 27 ans de prison
12 M Sushila Karki à la tête du Népal
15 M Record du monde de Duplantis à 6,30 m
16 M Mort de Robert Redford
17 M Pacte de défense entre l'Arabie saoudite et le Pakistan
18 F Grande journée de grève
19 M Des avions russes violent le ciel estonien
21 M Le Royaume-Uni et le Canada reconnaissent la Palestine
22 M La France reconnaît la Palestine|F Ousmane Dembélé, Ballon d'or
23 F Mort de Claudia Cardinale
25 F Sarkozy condamné à cinq ans de prison|M Début de la révolte à Madagascar
27 M Bousculade à un meeting à Karur en Inde
28 M Les pro-européens gagnent en Moldavie
29 M Plan de paix de Trump pour Gaza
30 M Séisme à Cebu aux Philippines
# 2025-10
1 M Début du blocage budgétaire américain|M Mort de Jane Goodall
2 F Journée de grève contre l'austérité|M Attentat contre une synagogue de Manchester
3 M Guillaume devient grand-duc de Luxembourg|M Andrej Babiš gagne les élections tchèques
4 M Sanae Takaichi à la tête du parti au pouvoir au Japon
6 F Démission surprise de Sébastien Lecornu|M Prix Nobel de médecine sur le système immunitaire
7 M Michel Devoret, prix Nobel de physique
8 M Prix Nobel de chimie pour les réseaux métallo-organiques
9 F Robert Badinter au Panthéon|M Accord entre Israël et le Hamas|M László Krasznahorkai, Nobel de littérature
10 F Sébastien Lecornu renommé Premier ministre|M María Corina Machado, prix Nobel de la paix
11 M Mort de Diane Keaton
12 F Formation du gouvernement Lecornu II|M Élection présidentielle au Cameroun
13 M Libération des derniers otages vivants à Gaza|M Philippe Aghion, prix Nobel d'économie
14 F Lecornu propose de suspendre la réforme des retraites|M Le président malgache destitué
17 F Cédric Jubillar condamné à 30 ans de prison
19 F Cambriolage du musée du Louvre|M Rodrigo Paz élu en Bolivie
20 F Tornade meurtrière à Ermont
21 F Sarkozy incarcéré à la Santé|M Sanae Takaichi Première ministre du Japon
24 M Catherine Connolly élue présidente de l'Irlande|F Perpétuité pour la meurtrière de Lola
25 M Alassane Ouattara réélu en Côte d'Ivoire
26 M Javier Milei gagne les législatives argentines|M El-Fasher tombe au Soudan
28 M L'ouragan Melissa frappe la Jamaïque|M Opération policière sanglante à Rio
29 M Élections aux Pays-Bas, D66 en tête|M Élections contestées en Tanzanie
31 M L'ONU soutient le plan marocain pour le Sahara
# 2025-11
1 M Inauguration du Grand Musée égyptien
4 M Zohran Mamdani élu maire de New York|F Laurent Mauvignier, prix Goncourt|M Mort de Dick Cheney
5 F Shein ouvre au BHV à Paris|F Attaque à la voiture sur l'île d'Oléron
7 M Orelsan sort La fuite en avant
10 F Libération de Nicolas Sarkozy|M Ouverture de la COP30 à Belém
11 M Élections législatives en Irak
12 M Boualem Sansal gracié par l'Algérie|M Fin du blocage budgétaire américain
13 F Dix ans des attentats du 13-Novembre
16 M Premier tour de la présidentielle au Chili
17 M Sheikh Hasina condamnée à mort par contumace
21 M Enlèvement de plus de 300 élèves au Nigeria|M Séisme au Bangladesh
22 M Jair Bolsonaro arrêté
24 M Mort de Jimmy Cliff
26 M Incendie géant à Hong Kong|M Coup d'État en Guinée-Bissau
27 M Dernière saison de Stranger Things
28 M Inondations meurtrières à Sumatra
30 M Élections générales au Honduras
# 2025-12
6 F Hinaupoko Devèze élue Miss France
7 M Tentative de coup d'État au Bénin
10 M Réseaux sociaux interdits aux moins de 16 ans en Australie
11 M Clair Obscur, jeu de l'année|M Démission du gouvernement bulgare
13 F Inauguration du téléphérique du Val-de-Marne
14 M Attentat de la plage de Bondi à Sydney|M José Antonio Kast élu président du Chili|M Mort de Rob Reiner
18 F Frédéric Péchier condamné à perpétuité
19 F Échec des discussions sur le budget 2026
23 F Loi spéciale faute de budget 2026
28 F Mort de Brigitte Bardot
`;
export const EVENEMENTS = {};   // "AAAA-MM-JJ" → ["M title", "F title"]
let mois = "";
for (const l of LISTE.trim().split("\n")) {
  if (l[0] === "#") { mois = l.slice(2); continue; }
  const [, j, reste] = /^(\d+) (.*)$/.exec(l);
  EVENEMENTS[`${mois}-${j.padStart(2, "0")}`] = reste.split("|");
}
