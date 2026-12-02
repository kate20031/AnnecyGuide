/* =====================================================================
   DONNÉES DU THÈME « IDÉES D'ACTIVITÉS »
   Texte repris du Google Doc de l'équipe (onglet « Idées d'activités »).
   Chaque activité :
     sec      rubrique (festivals, cinemas, sport, table, chateaux, spectacles)
     cover    couverture : { color, ink: "dark"|"light", img?, credit?, url?, pos?, icon? }
              (img = photo dans images/activites/, sinon icon = illustration de js/icons.js)
     desc     description (texte, ou liste de paragraphes)
     facts    lignes courtes [libellé, valeur]
     lists    listes détaillées { titre: [lignes] }
     tip      bon plan / à savoir
     lat, lon position sur la carte (pour « Voir sur la carte »)
     gmaps    recherche Google Maps (pour « Photos sur Google Maps »)
     link     site officiel
     months   mois de l'année (1 = janvier) pour le calendrier « Au fil de l'année »
   ===================================================================== */

window.ACTIVITES = {
    sections: [
        {
            id: 'festivals', title: 'Annecy en fête : les festivals à ne pas rater',
            sub: 'Pour les amoureux de l’animation, de la musique et des traditions. Annecy ne se résume pas à son lac : toute l’année, la ville accueille des événements qui attirent des visiteurs du monde entier. Pour un étudiant, c’est l’occasion de découvrir la ville autrement, de sortir avec ses amis et parfois de profiter d’animations gratuites ou à tarif réduit.',
            note: 'Pour les festivals, les affiches présentées sont celles de la dernière édition.'
        },
        { id: 'cinemas', title: 'Écran noir, popcorn et petit budget : les cinémas' },
        { id: 'sport', title: 'Glisse, vol et grand air : le sport à Annecy' },
        {
            id: 'nature', title: 'Lac et montagne : les sorties nature',
            sub: 'Se baigner, pédaler, randonner ou skier : Annecy est entourée de nature, souvent à petit prix ou gratuitement.'
        },
        {
            id: 'pass', title: 'Pass et réductions étudiants',
            sub: 'Avec ta carte étudiante, beaucoup de sorties coûtent moins cher. Garde-la toujours sur toi !'
        },
        {
            id: 'chateaux', title: 'Remonter le temps : châteaux et vieille ville',
            sub: 'Le château, le palais de l’Île, le marché et les jardins au bord du lac.'
        },
        { id: 'spectacles', title: 'Spectacles et expos : la scène culturelle' }
    ],

    items: [
        /* ---------- 1. Festivals ---------- */
        {
            id: 'high-five', sec: 'festivals', name: 'High Five Festival', months: [9, 10],
            cover: { color: '#8b5cf6', ink: 'light', img: 'images/activites/high-five.jpg', pos: 'center 30%', credit: 'Affiche de la dernière édition', url: 'https://highfive-festival.com/' },
            desc: 'Le High Five Festival est un rendez-vous incontournable pour les passionnés de ski, de snowboard et de culture montagnarde. Au programme : projections de films, rencontres avec des sportifs, conférences, concerts et animations. C’est une excellente sortie à faire entre amis.',
            facts: [['Période', 'Généralement fin septembre ou début octobre, sur un week-end'], ['Lieu', 'Différents espaces à Annecy, notamment le cinéma Pathé et le village du festival'], ['Tarifs', 'Variables selon les projections, les activités et les pass']],
            lat: 45.90341, lon: 6.12337, mapNote: 'Lieu principal : cinéma Pathé', gmaps: 'Pathé Annecy, 7 avenue de Brogny, Annecy',
            link: 'https://highfive-festival.com/'
        },

        {
            id: 'retour-alpages', sec: 'festivals', name: 'Retour des alpages', months: [10], label: 'La fête des troupeaux',
            cover: { color: '#ff7a1a', ink: 'light', img: 'images/activites/retour-alpages.jpg', pos: 'center 30%' }, free: true,
            desc: 'Cette fête traditionnelle célèbre la descente des troupeaux des montagnes après l’été. Les rues de la vieille ville accueillent des vaches, des moutons, des artisans, des musiciens et des groupes folkloriques. On peut également découvrir les spécialités gastronomiques de la région et les anciens métiers savoyards.',
            facts: [['Période', 'Généralement le deuxième samedi d’octobre'], ['Lieu', 'Vieille ville d’Annecy, notamment les rues piétonnes du centre historique'], ['Tarif', 'Entièrement gratuit']],
            lat: 45.89840, lon: 6.12489, gmaps: 'Rue Sainte-Claire, Annecy',
            link: 'https://en.lac-annecy.com/event/retour-des-alpages-annecy/'
        },

        {
            id: 'momiji', sec: 'festivals', name: 'Momiji', months: [10], label: 'Spectacle à l’Auditorium de Seynod',
            cover: { color: '#ef3b3b', ink: 'light', img: 'images/activites/momiji.jpg', pos: 'center 42%', credit: 'Affiche de la dernière édition', url: 'https://www.auditoriumseynod.com/theme/momiji-28032/?lang=fr' },
            desc: 'Momiji est un événement consacré à la culture et au cinéma d’animation japonais. Pendant un week-end, les visiteurs peuvent découvrir des films d’animation, des classiques japonais, des séances spéciales et participer à différents ateliers : dessin manga, origami, mini-jardins zen et activités culturelles japonaises. C’est une activité originale pour les amateurs de mangas et de culture japonaise.',
            facts: [['Période', 'Généralement en octobre, autour des vacances scolaires d’automne'], ['Lieu', 'Auditorium de Seynod, 1 place de l’Hôtel-de-Ville, 74600 Annecy'], ['Accès', 'Accessible en bus depuis le centre-ville']],
            lists: { 'Tarifs indicatifs': ['Un film : 5 €', 'Junk Night : 8 €', 'Pass journée : 12 €', 'Pass week-end : 20 €'] },
            lat: 45.88871, lon: 6.10201, gmaps: 'Auditorium de Seynod, Annecy',
            link: 'https://www.auditoriumseynod.com/theme/momiji-28032/?lang=fr'
        },

        {
            id: 'annecy-festival', sec: 'festivals', name: 'Annecy Festival', months: [6], label: 'Le festival international du cinéma d’animation',
            cover: { color: '#19b8e0', ink: 'light', img: 'images/activites/annecy-festival-affiche.jpg', pos: 'center 24%', credit: 'Affiche de la dernière édition', url: 'https://www.annecyfestival.com/' },
            desc: 'Le Festival international du film d’animation d’Annecy est l’un des plus grands festivals d’animation au monde. Il accueille des réalisateurs, des étudiants, des studios et des passionnés venus de nombreux pays. Pendant une semaine, la ville propose des projections de films, des avant-premières, des expositions, des rencontres avec des professionnels et des projections en plein air. C’est un événement particulièrement intéressant pour les étudiants passionnés de cinéma, de dessin et de création numérique.',
            facts: [['Période', 'Généralement en juin, pendant environ une semaine'], ['Lieu', 'Plusieurs endroits à Annecy, notamment Bonlieu, le cinéma Pathé, la salle Pierre Lamy et le Pâquier pour certaines projections en plein air']],
            lists: { 'Tarifs indicatifs': ['Accréditations : tarifs variables selon la formule et la période d’achat', 'Billets individuels : prix variables selon les séances', 'Certaines animations et projections en plein air sont gratuites'] },
            tipLabel: 'Bon plan étudiant', tip: 'Renseignez-vous sur les offres étudiantes.',
            lat: 45.90187, lon: 6.12800, mapNote: 'Lieu principal : Bonlieu', gmaps: 'Bonlieu Scène nationale, Annecy',
            link: 'https://www.annecyfestival.com/'
        },

        {
            id: 'carnaval', sec: 'festivals', name: 'Carnaval vénitien', label: 'Des centaines de costumes dans la vieille ville', months: [2, 3],
            cover: { color: '#d99bf0', ink: 'light', img: 'images/activites/carnaval.jpg', credit: 'Franco Sergi, CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Annecy_Carnaval_(13337451633).jpg', pos: 'center 35%' }, free: true,
            desc: 'Chaque année, fin février ou début mars, Annecy se transforme en petite Venise. Plus de 500 personnes masquées, avec des costumes souvent faits à la main, se promènent et posent dans la vieille ville et aux Jardins de l’Europe. Ici, pas de chars ni de défilé pressé : on flâne et on prend des photos.',
            facts: [['Période', 'Le deuxième week-end après Mardi gras, du vendredi au dimanche. Annoncé du 19 au 21 février 2027'], ['Lieu', 'Vieille ville et Jardins de l’Europe'], ['Tarif', 'Gratuit']],
            lat: 45.89900, lon: 6.13000, gmaps: 'Jardins de l’Europe, Annecy',
            link: 'https://en.lac-annecy.com/must-sees/the-venetian-carnival/'
        },

        {
            id: 'fete-musique', sec: 'festivals', name: 'Fête de la musique', label: 'Des concerts gratuits partout en ville', months: [6],
            cover: { color: '#f45fb5', ink: 'light', img: 'images/activites/paquier.jpg', credit: 'Photo du Pâquier : Guilhem Vellut, CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Le_Paquier_@_Annecy_(34660192114).jpg', pos: 'center 45%' }, free: true,
            desc: 'Chaque 21 juin, la musique envahit Annecy. La Ville installe plusieurs scènes officielles, du Pâquier à la plage d’Albigny, et les bars, les associations et les écoles de musique jouent aussi dans les rues. Rock, jazz, reggae, chanson française : il y en a pour tous les goûts, et tout est gratuit.',
            facts: [['Date', 'Le 21 juin, en général de la fin d’après-midi jusqu’à 23 h'], ['Lieu', 'Le Pâquier, la plage d’Albigny, la vieille ville (promenades du Thiou et Jacquet) et les communes déléguées'], ['Tarif', 'Gratuit']],
            tipLabel: 'À savoir', tip: 'Le programme sort quelques jours avant : regarde-le pour choisir tes scènes. Les concerts dépendent aussi de la météo.',
            lat: 45.90070, lon: 6.13180, gmaps: 'Le Pâquier, Annecy',
            link: 'https://www.tourisme-haute-savoie.com/actualites-de-haute-savoie/fete-de-la-musique-2026-a-annecy-le-guide-complet/'
        },

        {
            id: 'annecy-paysages', sec: 'festivals', name: 'Annecy Paysages', label: 'Un parcours d’art en plein air', months: [7, 8, 9],
            cover: { color: '#b8f56a', ink: 'dark', img: 'images/activites/annecy-paysages.jpg', credit: 'Guilhem Vellut, CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Annecy_Paysages_(51195259133).jpg', pos: 'center 50%' }, free: true,
            desc: 'Chaque été, un parcours d’œuvres d’art et de jardins s’installe en plein air, au départ de Bonlieu, le long du Thiou, aux Jardins de l’Europe et dans la vieille ville. Une jolie balade gratuite, à faire à ton rythme avec la carte interactive.',
            facts: [['Période', 'En été, en général de juillet à septembre'], ['Départ', 'Bonlieu, puis le Thiou, les Jardins de l’Europe et la vieille ville'], ['Tarif', 'Gratuit, sans réservation']],
            tipLabel: 'À savoir', tip: 'Le festival a lieu tous les deux ans, avec de nouvelles œuvres (prochaine édition en 2027). Les autres étés, le parcours montre les œuvres des éditions précédentes.',
            lat: 45.90187, lon: 6.12800, gmaps: 'Bonlieu, Annecy',
            link: 'https://www.annecy-ville.fr/festival-annecy-paysages/'
        },

        {
            id: 'fete-du-lac', sec: 'festivals', name: 'Fête du Lac', label: 'Le grand feu d’artifice sur le lac', months: [8],
            cover: { color: '#8b5cf6', ink: 'light', img: 'images/activites/fete-du-lac.jpg', credit: 'Semnoz, CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Feu_d%27artifice_lors_de_la_f%C3%AAte_du_lac_d%27Annecy_2005.jpg', pos: 'center 50%' },
            desc: ['Début août, la baie d’Albigny accueille un grand spectacle de nuit : feux d’artifice, jets d’eau et lumières en musique. Il commence à la tombée de la nuit, vers 22 h, et dure environ 1 h 10.',
                'Les places au bord du lac sont payantes. On peut aussi regarder gratuitement depuis les hauteurs autour du lac.'],
            facts: [['Date', 'Un samedi début août (le 1er août en 2026)'], ['Lieu', 'Baie d’Albigny, Annecy-le-Vieux'], ['Tarif', 'Places payantes, prix selon la zone. Vue gratuite depuis les hauteurs']],
            tipLabel: 'À savoir', tip: 'La billetterie ouvre en juin : regarde les prix et les zones sur le site officiel.',
            lat: 45.90464, lon: 6.14627, gmaps: 'Baie d’Albigny, Annecy',
            link: 'https://en.lac-annecy.com/event/fete-du-lac-annecy/'
        },

        {
            id: 'noel-des-alpes', sec: 'festivals', name: 'Noël des Alpes', label: 'Le marché de Noël d’Annecy', months: [11, 12, 1],
            cover: { color: '#ef3b3b', ink: 'light', img: 'images/activites/noel-des-alpes.jpg', credit: 'Guilhem Vellut, CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Illuminations_de_No%C3%ABl_@_Annecy_(50972525516).jpg', pos: 'center 60%' }, free: true,
            desc: 'De fin novembre à début janvier, Annecy installe son marché de Noël, avec près de 200 chalets dans le centre historique, sur les quais et aux Jardins de l’Europe. Vin chaud, artisanat et illuminations : idéal pour une sortie entre amis avant les vacances.',
            facts: [['Dates', 'Du 26 novembre 2026 au 3 janvier 2027'], ['Horaires', 'Du dimanche au mercredi 11 h – 21 h, du jeudi au samedi 11 h – 22 h. Fermeture à 20 h les 24 et 31 décembre'], ['Lieu', 'Centre historique, quais et Jardins de l’Europe'], ['Tarif', 'Entrée gratuite']],
            lat: 45.89900, lon: 6.13000, gmaps: 'Jardins de l’Europe, Annecy',
            link: 'https://hautesavoiemontblanc-tourisme.com/offres/noel-des-alpes-annecy-fr-6077041/'
        },

        /* ---------- 2. Cinémas ---------- */
        {
            id: 'nemours', sec: 'cinemas', name: 'Cinéma Les Nemours', label: 'Le cinéma d’art et d’essai',
            cover: { color: '#ffe94d', ink: 'dark', icon: 'film' },
            desc: 'Situé en plein centre-ville, le cinéma Les 4 Nemours est un cinéma indépendant et historique d’Annecy. Il propose des films d’auteur, des films internationaux, des versions originales sous-titrées (VOST), des avant-premières et des rencontres avec des réalisateurs. C’est un endroit idéal pour découvrir un cinéma différent et améliorer sa compréhension du français.',
            facts: [['Adresse', '2 place Sainte-Claire, 74000 Annecy'], ['Programmation', 'Films d’auteur, films internationaux, VOST, avant-premières et débats'], ['Séances', 'Toute l’année, généralement en journée et en soirée. Les horaires varient selon les films']],
            lists: { 'Tarifs indicatifs': ['Du lundi au jeudi : 9 €', 'Du vendredi au dimanche et jours fériés : 10 €', 'Moins de 14 ans : 5 €', 'Carte Cinéphile (10 entrées) : 70 € + 1,50 € de frais de gestion'] },
            lat: 45.89845, lon: 6.12351, gmaps: 'Cinéma Les Nemours, Place Sainte-Claire, Annecy',
            link: 'https://www.haute-savoie-tourisme.org/index.php/705223-cinema-4-nemours'
        },

        {
            id: 'pathe', sec: 'cinemas', name: 'Pathé Annecy', label: 'Les grosses sorties',
            cover: { color: '#f45fb5', ink: 'light', icon: 'popcorn' },
            desc: 'Le Pathé Annecy est un grand cinéma moderne situé près du centre commercial Courier. Il propose les dernières sorties françaises et internationales, les blockbusters, les films d’animation et certaines séances en 3D. C’est un bon choix pour une sortie entre amis ou pour découvrir les grands films du moment.',
            facts: [['Adresse', '7 avenue de Brogny, 74000 Annecy'], ['Programmation', 'Films récents, blockbusters, comédies, films d’action et animations'], ['Séances', 'Tous les jours, avec des horaires variables, généralement de la fin de matinée jusqu’au soir']],
            lists: { 'Tarifs indicatifs': ['Plein tarif : 15,80 €', 'Étudiants et scolaires : 9,90 €', 'Moins de 14 ans : 6,80 €', 'Séance du matin (avant midi) : 9,50 €'] },
            lat: 45.90341, lon: 6.12337, gmaps: 'Pathé Annecy, 7 avenue de Brogny, Annecy',
            link: 'https://www.pathe.fr/cinemas/cinema-pathe-annecy'
        },

        /* ---------- 3. Sport ---------- */
        {
            id: 'patinoire', sec: 'sport', name: 'Patinoire d’Annecy', label: 'Patinoire Jean Régis',
            cover: { color: '#19b8e0', ink: 'light', icon: 'skate' },
            desc: 'La patinoire Jean Régis est une patinoire couverte ouverte toute l’année. Elle propose des séances de patinage public, des soirées à thème pendant les vacances scolaires. C’est une sortie simple et conviviale à faire entre amis, en famille ou même pour découvrir le patinage pour la première fois.',
            facts: [['Adresse', '90 chemin des Fins Nord, 74000 Annecy'], ['Période', 'Ouverte toute l’année, avec des horaires différents pendant les vacances scolaires']],
            lists: {
                'Horaires habituels en période scolaire': ['Mardi : soirée de 20 h 45 à 22 h', 'Mercredi : 14 h à 17 h', 'Vendredi : soirée de 20 h 45 à 22 h 45', 'Samedi : 14 h à 17 h', 'Dimanche : 10 h à 12 h'],
                'Tarifs indicatifs': ['Entrée adulte : 4,90 €', 'Entrée avec location de patins : 8,60 €', 'Tarif réduit (étudiants et jeunes jusqu’à 25 ans) : 3,70 €', 'Tarif réduit avec location de patins : 6,50 €', 'Moins de 3 ans : gratuit']
            },
            tipLabel: 'À savoir', tip: 'Les horaires peuvent changer pendant les vacances scolaires et certaines séances peuvent être annulées en raison de compétitions ou de matchs de hockey.',
            lat: 45.92099, lon: 6.12158, gmaps: 'Patinoire Jean Régis, 90 chemin des Fins Nord, Annecy',
            link: 'https://www.annecy.fr/activites/sport/patinoire'
        },

        {
            id: 'parapente', sec: 'sport', name: 'Parapente au-dessus du lac', label: 'Une expérience inoubliable',
            cover: { color: '#f45fb5', ink: 'light', img: 'images/activites/parapente.jpg', credit: 'Guilhem Vellut, CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Parapente_@_Aire_de_d%C3%A9collage_@_Col_de_la_Forclaz_(51223038610).jpg', pos: 'center 35%' },
            desc: ['Le parapente est l’une des expériences les plus impressionnantes à vivre autour d’Annecy. Accompagné d’un moniteur professionnel, vous prenez votre envol en tandem depuis les hauteurs de Talloires ou du col de la Forclaz. Pendant le vol, vous profitez d’une vue exceptionnelle sur le lac turquoise, les montagnes et les villages environnants.',
                'C’est plutôt un « bon plan exceptionnel » qu’une sortie régulière : une activité parfaite pour un anniversaire, un cadeau ou la visite de la famille.'],
            facts: [['Lieu de départ', 'Généralement le col de la Forclaz ou Planfait, à Talloires-Montmin'], ['Période', 'Certains prestataires proposent des vols toute l’année, mais les conditions météorologiques sont déterminantes. La période la plus favorable est généralement du printemps à l’automne'], ['Durée', 'Environ 10 à 50 minutes de vol selon la formule choisie']],
            lat: 45.80846, lon: 6.24475, gmaps: 'Col de la Forclaz, Talloires-Montmin',
            link: 'https://www.getyourguide.com/annecy-l1315/paragliding-flight-over-lake-annecy-talloires-t989989/'
        },

        {
            id: 'maxi-race', sec: 'sport', name: 'Maxi-Race', label: 'Le trail du tour du lac', months: [5],
            cover: { color: '#ff7a1a', ink: 'light', icon: 'run' },
            desc: ['La Maxi-Race est la grande course de trail autour du lac d’Annecy. Le même week-end, plusieurs distances permettent à chacun de trouver la sienne, en solo ou en relais. Même sans courir, c’est une très belle ambiance à vivre en spectateur ou en bénévole.',
                'La course phare, le Tour du Lac, fait 100 km avec plus de 5 000 m de dénivelé positif.'],
            facts: [['Prochaine édition', 'Du 28 au 30 mai 2027 (course de 100 km le samedi 29 mai)'], ['Lieu', 'Autour du lac d’Annecy'], ['Inscription', 'Sur le site officiel, avec tirage au sort ou liste d’attente : les places partent très vite']],
            lists: { 'Les distances': ['Quart du Tour du Lac : environ 20 km, au départ du Semnoz', 'Demi Tour : 55 km, au départ de Doussard (jusqu’à 1 650 m d’altitude)', 'Tour du Lac : 100 km, environ 5 400 m de dénivelé positif', 'Solo ou relais selon les formats'] },
            tipLabel: 'À savoir', tip: 'Les tarifs et les dates d’inscription changent chaque année : consulte le site de la course dès l’automne.',
            lat: 45.89926, lon: 6.12939, gmaps: 'Maxi-Race Annecy', link: 'https://www.maxi-race.org/'
        },

        {
            id: 'hardloop-trail', sec: 'sport', name: 'Hardloop Trail d’Annecy', label: 'Les Glaisins, tout près du campus', months: [4],
            cover: { color: '#19b8e0', ink: 'light', icon: 'run' },
            desc: 'Organisé par des clubs annéciens, ce trail part du complexe sportif des Glaisins, à Annecy-le-Vieux, tout près du campus. Les parcours montent dans les sentiers avec de beaux points de vue sur le lac. Il y a un format pour les débutants comme pour les coureurs confirmés, et des courses pour les enfants.',
            facts: [['Prochaine édition', 'Début avril 2027 (week-end du 10-11 avril annoncé, à confirmer)'], ['Départ', 'Complexe sportif des Glaisins, Annecy-le-Vieux'], ['Inscription', 'En ligne, avec licence ou certificat médical / questionnaire de santé']],
            lists: { 'Les parcours (édition 2026, ils peuvent évoluer)': ['Le Baret : environ 37 km, 2 400 m de dénivelé positif', 'Le Veyrier : environ 23 km, plus de 1 200 m de dénivelé positif', 'Courses plus courtes : environ 10 km et City Trail Duo à deux', 'Courses jeunes le samedi'] },
            tipLabel: 'À savoir', tip: 'Édition 2026 : environ 55 € pour le Baret et 40 € pour le Veyrier. Les formats et les prix changent chaque année.',
            lat: 45.9167, lon: 6.1478, gmaps: 'Complexe sportif des Glaisins, Annecy-le-Vieux', link: 'https://www.trailannecy.fr/'
        },

        {
            id: 'marathon-lac', sec: 'sport', name: 'Marathon du Lac d’Annecy', label: '5 km, 10 km, semi ou marathon', months: [4],
            cover: { color: '#b8f56a', ink: 'dark', icon: 'run' },
            desc: 'Le Brooks Marathon du lac d’Annecy se court sur deux jours, avec des distances pour tous les niveaux : 5 km, 10 km, semi-marathon et marathon. Le départ et l’arrivée sont au Pâquier, au bord du lac : un cadre idéal pour une première course.',
            facts: [['Prochaine édition', 'Les 24 et 25 avril 2027 (46e édition)'], ['Lieu', 'Le Pâquier, Annecy'], ['Distances', '5 km, 10 km, semi-marathon et marathon']],
            tipLabel: 'Notre conseil', tip: 'Le 5 km et le 10 km sont parfaits pour tester ta forme. Inscris-toi tôt : les prix augmentent près de la date.',
            lat: 45.89728, lon: 6.14170, gmaps: 'Le Pâquier, Annecy', link: 'https://www.marathondulacannecy.fr/'
        },

        {
            id: 'fc-annecy', sec: 'sport', name: 'FC Annecy', label: 'Du football en Ligue 2', months: [5, 9, 10, 12],
            cover: { color: '#e11d48', ink: 'light', icon: 'football' },
            desc: 'Le FC Annecy joue en Ligue 2 BKT au Parc des Sports. C’est une sortie sportive abordable pour une soirée entre amis, avec une ambiance de stade familiale.',
            facts: [['Adresse', 'Parc des Sports, 1 rue Baron Pierre de Coubertin, 74000 Annecy'], ['Saison 2026-2027', 'Matchs à domicile d’août à mai, calendrier sur le site du club'], ['Billets', 'À partir de 10 € environ, selon le match et la place'], ['Accès', 'Bus lignes 5 ou 12, ou Rythmo 2']],
            tipLabel: 'À savoir', tip: 'Les prix varient selon l’adversaire et la tribune : regarde la billetterie officielle, et demande s’il existe un tarif jeune ou étudiant.',
            lat: 45.9115, lon: 6.1297, gmaps: 'Parc des Sports, 1 rue Baron Pierre de Coubertin, Annecy', link: 'https://www.fc-annecy.fr/'
        },

        {
            id: 'baar-rugby', sec: 'sport', name: 'BAAR Rugby', label: 'Le rugby annécien', months: [3, 9, 11],
            cover: { color: '#c9742e', ink: 'light', icon: 'rugby' },
            desc: 'Le BAAR (Bassin Annecy Aravis Rugby) réunit les clubs annéciens de rugby. L’équipe première joue en Fédérale 1. Tu peux venir voir un match, ou même t’inscrire pour jouer, en compétition ou en loisir (touch rugby).',
            facts: [['Niveau', 'Équipe première en Fédérale 1'], ['Lieu', 'Annecy-le-Vieux (stade du Pré d’Avril)'], ['Saison', 'De septembre à mai environ']],
            tipLabel: 'À savoir', tip: 'Pour les horaires de match et les inscriptions, regarde le site du club ou ses réseaux sociaux.',
            lat: 45.9205, lon: 6.1485, gmaps: 'Rugby Club Annecy-le-Vieux, Pré d’Avril, Annecy-le-Vieux', link: 'https://www.baarannecy.com/'
        },

        {
            id: 'annecy-hockey', sec: 'sport', name: 'Annecy Hockey Club', label: 'Les Chevaliers du Lac', months: [1, 2, 10, 11],
            cover: { color: '#19b8e0', ink: 'light', icon: 'hockey' },
            desc: 'Fondé en 1972, l’Annecy Hockey Club, surnommé les « Chevaliers du Lac », joue ses matchs à la patinoire Jean Régis. Il a été plusieurs fois champion de France de Division 2. Une soirée de hockey, c’est de l’ambiance garantie, en général à petit prix.',
            facts: [['Lieu', 'Patinoire Jean Régis, 90 chemin des Fins Nord, 74000 Annecy'], ['Niveau', 'Équipe première en Division 2'], ['Saison', 'D’automne au début du printemps']],
            tipLabel: 'À savoir', tip: 'Les matchs peuvent annuler des séances de patinage public : vérifie le calendrier du club.',
            lat: 45.92099, lon: 6.12158, gmaps: 'Patinoire Jean Régis, 90 chemin des Fins Nord, Annecy', link: 'https://www.annecy-hockey.com/'
        },

        {
            id: 'ski-stations', sec: 'sport', name: 'Ski autour d’Annecy', label: 'Semnoz, La Clusaz, Le Grand-Bornand', months: [12, 1, 2, 3],
            cover: { color: '#8b5cf6', ink: 'light', icon: 'ski' },
            desc: ['On peut skier à la journée depuis Annecy. Le Semnoz, à moins de 25 minutes, est la plus petite et la plus économique des stations. La Clusaz et Le Grand-Bornand, à environ 40 minutes, sont de grandes stations avec beaucoup plus de pistes.',
                'Sans voiture, les bus de la ligne 62/63 partent de la gare routière d’Annecy. Les forfaits « ski + bus » sont souvent plus avantageux que de payer les deux séparément.'],
            facts: [['Semnoz', 'Environ 25 min d’Annecy. Forfait journée : environ 16 € (tarif d’une ancienne saison). Navette Sibra : 1,50 € le trajet'], ['La Clusaz', 'Environ 40 min. Étudiants : 49,50 € par jour avec l’abonnement Liberté (au lieu de 54,50 €), ou 35 € le forfait « ski + bus » depuis Annecy'], ['Le Grand-Bornand', 'Environ 40 min. Offre « ski + bus » depuis Annecy : environ 42 € la saison dernière'], ['Saison', 'Ouvertures prévues début à mi-décembre 2026, fermetures en avril 2027']],
            lists: { 'Pour y aller sans voiture': ['Bus 62/63 depuis la gare routière d’Annecy vers La Clusaz et Le Grand-Bornand', 'Bus Sibra en hiver vers le Semnoz', 'Forfait « ski + bus » : à acheter dans le bus, puis à présenter à la caisse'] },
            tipLabel: 'À vérifier', tip: 'Les prix et les dates de la saison 2026-2027 ne sont pas tous confirmés : regarde les sites des stations avant d’y aller. Pour le ski de fond, le plateau des Glières est à environ 40 minutes.',
            lat: 45.9046, lon: 6.4237, gmaps: 'La Clusaz, gare routière', mapNote: 'Exemple : La Clusaz', link: 'https://forfait.laclusaz.com/fr/offre-etudiant'
        },

        /* ---------- 4. Lac et montagne ---------- */
        {
            id: 'albigny', sec: 'nature', name: 'Plage d’Albigny', label: 'La plage gratuite près du campus', months: [7, 8],
            cover: { color: '#19b8e0', ink: 'light', img: 'images/activites/albigny.jpg', credit: 'Guilhem Vellut, CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Plage_d%27Albigny_@_Annecy.jpg', pos: 'center 60%' }, free: true,
            desc: 'À Annecy-le-Vieux, tout près du campus, la plage d’Albigny est l’une des seules plages gratuites d’Annecy, avec celle des Marquisats. Pelouse, vue sur les montagnes et accès direct au lac : parfait pour se baigner, pique-niquer ou se retrouver entre amis après les cours.',
            facts: [['Adresse', 'Avenue du Petit Port, 74940 Annecy-le-Vieux'], ['Tarif', 'Gratuit'], ['Baignade surveillée', 'En juillet et en août, généralement de 11 h à 19 h'], ['Sur place', 'Douches, toilettes, restauration à proximité et piste cyclable']],
            tipLabel: 'À savoir', tip: 'Les dates et les horaires de surveillance changent chaque année : vérifie sur le site de la ville avant d’y aller.',
            lat: 45.90464, lon: 6.14627, gmaps: 'Plage d’Albigny, Annecy-le-Vieux',
            link: 'https://www.annecy-ville.fr/plage-d-albigny/'
        },

        {
            id: 'velo-lac', sec: 'nature', name: 'Le tour du lac à vélo', label: 'Une boucle d’environ 40 km', months: [4, 5, 6, 7, 8, 9, 10],
            cover: { color: '#b8f56a', ink: 'dark', img: 'images/activites/velo-lac.jpg', credit: 'Florian Pépellin, CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Caf%C3%A9_cycliste_Gare_de_Duingt_et_piste_cyclable_(avril_2023).JPG', pos: 'center 60%' }, free: true,
            desc: ['Sur la rive ouest, une voie verte construite sur l’ancienne voie ferrée longe le lac jusqu’au bout du lac : près de 33 km réservés aux vélos et aux piétons, larges et bien sécurisés, avec de l’eau et des toilettes en chemin.',
                'Le tour complet du lac fait environ 40 km, avec une montée à Talloires. Compte 2 h 30 à 3 h en prenant ton temps, pauses comprises.'],
            facts: [['Départ conseillé', 'Les Marquisats, à Annecy'], ['Distance', 'Environ 40 km pour la boucle complète'], ['Durée', 'Environ 2 h 30 à 3 h à un rythme tranquille'], ['Tarif', 'Gratuit : il te faut juste un vélo']],
            tipLabel: 'Notre conseil', tip: 'Regarde la carte des pistes cyclables du SILA avant de partir : elle montre le parcours et les services.',
            lat: 45.89268, lon: 6.13729, gmaps: 'Voie verte du lac d’Annecy, Les Marquisats, Annecy', mapNote: 'Point de départ conseillé : les Marquisats.',
            link: 'https://www.sila.fr/wp-content/uploads/2026/06/Depliant-Piste-cyclable-Annecy-2026.pdf'
        },

        {
            id: 'semnoz', sec: 'nature', name: 'Le Semnoz', label: 'La montagne d’Annecy, été comme hiver', months: [1, 2, 3, 7, 8, 12],
            cover: { color: '#8b5cf6', ink: 'light', img: 'images/activites/semnoz.jpg', credit: 'Guilhem Vellut, CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Cr%C3%AAt_de_Ch%C3%A2tillon_@_Plateau_du_Semnoz_(51749501224).jpg', pos: 'center 55%' },
            desc: ['Le Semnoz est la montagne qui domine Annecy. En été, on y randonne : le sentier du Crêt de l’Aigle est facile, avec une belle vue. En hiver, c’est une petite station de ski alpin et de ski nordique, avec environ 35 km de pistes de fond.',
                'Un bus Sibra monte au Semnoz depuis la gare routière d’Annecy pendant l’été et pendant la saison de ski.'],
            facts: [['Lieu', 'Crêt de Châtillon, au sud d’Annecy'], ['En été', 'Randonnée, par exemple le sentier du Crêt de l’Aigle'], ['En hiver', 'Ski alpin et ski nordique (environ 35 km de pistes)'], ['Accès', 'Bus Sibra en été et pendant la saison de ski']],
            tipLabel: 'À savoir', tip: 'Les dates et les tarifs du bus changent chaque saison : vérifie sur le site de Sibra avant de partir.',
            lat: 45.79766, lon: 6.10716, gmaps: 'Semnoz, Crêt de Châtillon, Annecy',
            link: 'https://en.lac-annecy.com/webzine/mount-semnoz'
        },

        {
            id: 'gorges-fier', sec: 'nature', name: 'Les Gorges du Fier', label: 'Une balade à flanc de falaise', months: [3, 4, 5, 6, 7, 8, 9, 10],
            cover: { color: '#ff7a1a', ink: 'light', img: 'images/activites/gorges-fier.jpg', credit: 'Tiia Monto, CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Gorges_du_Fier_3.jpg', pos: 'center 40%' },
            desc: 'À Lovagny, à une dizaine de kilomètres d’Annecy, une passerelle accrochée à la falaise suit la rivière du Fier au fond d’un canyon très étroit. Une visite courte et impressionnante, idéale pour une après-midi ou quand ta famille vient te voir.',
            facts: [['Adresse', 'Gorges du Fier, 74330 Lovagny'], ['Tarif', '6 € (à partir de 16 ans)'], ['Saison', 'De mi-mars à mi-octobre, fermé en hiver'], ['Horaires', 'Au printemps et en automne : 9 h 30 – 18 h 15, dernière entrée à 17 h 15'], ['Téléphone', '04 50 46 23 07']],
            tipLabel: 'À savoir', tip: 'Le site est fermé en hiver : vérifie les dates d’ouverture avant d’y aller.',
            lat: 45.89627, lon: 6.04272, gmaps: 'Gorges du Fier, Lovagny',
            link: 'https://en.lac-annecy.com/equipment/les-gorges-du-fier-lovagny'
        },

        {
            id: 'mont-veyrier', sec: 'nature', name: 'Le Mont Veyrier', label: 'La rando avec vue sur le lac', months: [5, 6, 7, 8, 9, 10],
            cover: { color: '#19b8e0', ink: 'light', img: 'images/activites/mont-veyrier.jpg', credit: 'Guilhem Vellut, CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Mont_Veyrier_@_Annecy_(50933099361).jpg', pos: 'center 45%' }, free: true,
            desc: 'Juste au-dessus d’Annecy-le-Vieux, le Mont Veyrier et le Mont Baron offrent l’une des plus belles vues sur le lac et les montagnes. C’est une vraie randonnée, avec du dénivelé, à faire par beau temps.',
            facts: [['Départ', 'Annecy-le-Vieux (parking du Petit Port) ou, pour une version plus courte, le parking du Pré Vernet'], ['Durée', 'Environ 4 h à 4 h 30 pour la boucle depuis Annecy-le-Vieux (environ 1 100 m de dénivelé). Environ 3 h 30 depuis le Pré Vernet'], ['Tarif', 'Gratuit']],
            tipLabel: 'À savoir', tip: 'Le chemin peut être glissant après la pluie et la fin est technique : prends de bonnes chaussures et assez d’eau.',
            lat: 45.90062, lon: 6.18262, gmaps: 'Mont Veyrier, Annecy',
            link: 'https://www.haute-savoie-tourisme.org/index.php/5639100-boucle-du-mont-veyrier'
        },

        {
            id: 'cascade-angon', sec: 'nature', name: 'Cascade d’Angon', label: 'Une cascade près de Talloires', months: [5, 6, 7, 8, 9],
            cover: { color: '#ff7a1a', ink: 'light', img: 'images/activites/cascade-angon.jpg', credit: 'Aupiano, CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Cascade_d%27Angon_2.jpg', pos: 'center 40%' }, free: true,
            desc: 'Près de Talloires, cette cascade d’une soixantaine de mètres tombe dans un petit canyon. L’accès est libre et gratuit, et la fin du chemin se fait à pied.',
            facts: [['Lieu', 'Angon, Talloires-Montmin'], ['Marche', 'Environ 1 h 15 à 3 h selon le point de départ. Plus facile depuis Vérel, au-dessus de la cascade'], ['En bus', 'Ligne 60 depuis Annecy jusqu’à Angon, le long du lac'], ['Tarif', 'Gratuit']],
            tipLabel: 'À savoir', tip: 'Le chemin reste glissant : prends de bonnes chaussures. Juste à côté, la plage d’Angon est elle aussi gratuite.',
            lat: 45.83393, lon: 6.22843, gmaps: 'Cascade d’Angon, Talloires',
            link: 'https://www.tourisme-haute-savoie.com/decouvrir-les-cascades-de-haute-savoie/la-cascade-dangon/'
        },

        /* ---------- Pass et réductions étudiants ---------- */
        {
            id: 'pass-cinema', sec: 'pass', name: 'Le cinéma moins cher', label: 'Tarif étudiant et CinéPass -26 au Pathé',
            cover: { color: '#ffe94d', ink: 'dark', img: 'images/activites/pathe.jpg', credit: 'Peter Glyn, CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Path%C3%A9_Annecy.jpg' },
            desc: 'Au Pathé Annecy, montre ta carte étudiante : la place est beaucoup moins chère. Si tu y vas souvent, le CinéPass -26 te donne un accès illimité aux séances pour un prix fixe par mois.',
            facts: [['Tarif étudiant', '9,90 € la place, sur justificatif (au lieu de 15,80 €)'], ['CinéPass -26', 'Séances illimitées pour les 16–25 ans, environ 18 à 19,40 € par mois'], ['Où', 'Pathé Annecy, 7 avenue de Brogny']],
            tipLabel: 'À savoir', tip: 'Les prix changent souvent : vérifie sur le site de Pathé avant de t’abonner.',
            lat: 45.90341, lon: 6.12337, gmaps: 'Pathé Annecy, 7 avenue de Brogny, Annecy',
            link: 'https://www.pathe.fr/cinepass'
        },

        {
            id: 'pass-bonlieu', sec: 'pass', name: 'Le théâtre à petit prix', label: 'L’abonnement réduit de Bonlieu',
            cover: { color: '#8b5cf6', ink: 'light', img: 'images/activites/bonlieu.jpg', credit: 'Guilhem Vellut, CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Bonlieu_@_Annecy_(35501202375).jpg' },
            desc: 'Bonlieu, la scène nationale d’Annecy, propose un abonnement réduit et un tarif de dernière minute pour les étudiants et les moins de 25 ans. Théâtre, danse, cirque, concerts : de quoi sortir souvent sans se ruiner.',
            facts: [['Abonnement réduit', '8 € (saison 2025-2026)'], ['Dernière minute', 'Un tarif spécial juste avant le spectacle, selon les places restantes'], ['Pour qui', 'Étudiants, moins de 25 ans, demandeurs d’emploi et autres publics éligibles']],
            tipLabel: 'À savoir', tip: 'Garde ta carte étudiante sur toi : un justificatif à jour est demandé quand tu retires tes billets.',
            lat: 45.90187, lon: 6.12800, gmaps: 'Bonlieu Scène nationale, Annecy',
            link: 'https://bonlieu-annecy.com/'
        },

        {
            id: 'pass-bus', sec: 'pass', name: 'Le bus moins cher', label: 'L’abonnement Sibra Jeune',
            cover: { color: '#19b8e0', ink: 'light', img: 'images/banners/gare.jpg', credit: 'Hugh Llewelyn, CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Annecy_station_(35466633296).jpg', pos: 'center 60%' },
            desc: 'Si tu prends souvent le bus, l’abonnement Jeune de Sibra revient bien moins cher que les tickets. Il est réservé aux étudiants de moins de 26 ans et se charge sur la carte Oùra.',
            facts: [['Prix', 'Environ 23,60 € par mois, 59 € par trimestre ou 156 € par an (tarifs 2024)'], ['Pour qui', 'Étudiants de moins de 26 ans, avec une attestation de scolarité ou une carte étudiante'], ['Support', 'Carte Oùra, valable 5 ans']],
            tipLabel: 'À savoir', tip: 'Vérifie les prix de cette année sur sibra.fr. Pour le train, regarde la carte illico LIBERTÉ JEUNES dans la rubrique « USMB · Vie étudiante ».',
            lat: 45.90167, lon: 6.12139, gmaps: 'Espace Sibra, gare d’Annecy',
            link: 'https://www.sibra.fr/'
        },

        {
            id: 'pass-musees', sec: 'pass', name: 'Les musées gratuits', label: 'Le premier dimanche du mois',
            cover: { color: '#ef3b3b', ink: 'light', img: 'images/activites/chateau.jpg', credit: 'Kemper Boyd, CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_d%27Annecy.jpg' }, free: '1er dimanche',
            desc: 'Le Musée-Château d’Annecy est gratuit pour tout le monde le premier dimanche du mois, d’octobre à mai. Le reste du temps, il existe un tarif réduit et un tarif spécial pour les étudiants.',
            facts: [['Gratuit', 'Le premier dimanche du mois, d’octobre à mai'], ['Tarif réduit', '3,50 € hors été, 4 € en juillet-août (plein tarif 6,50 € à 7 €)'], ['Étudiants', 'Un tarif spécial est annoncé : demande-le à l’accueil avec ta carte']],
            lat: 45.89755, lon: 6.12619, gmaps: 'Musée-Château d’Annecy',
            link: 'https://hautesavoiemontblanc-tourisme.com/offres/musee-chateau-dannecy-annecy-fr-5867326/'
        },

        /* ---------- 5. Châteaux et vieille ville ---------- */
        {
            id: 'chateau-annecy', sec: 'chateaux', name: 'Musée-Château d’Annecy',
            cover: { color: '#ffe94d', ink: 'dark', img: 'images/activites/chateau.jpg', credit: 'Kemper Boyd, CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_d%27Annecy.jpg' },
            free: 'Gratuit le 1er dimanche',
            desc: 'Installé dans un ancien château médiéval qui fut notamment la résidence des comtes de Genève aux XIIIe et XIVe siècles, le Musée-Château d’Annecy est l’un des monuments incontournables de la ville. La visite permet de découvrir des collections variées : archéologie du lac, sculptures médiévales, peintures de paysage, patrimoine régional, art contemporain et cinéma d’animation. Comptez environ une heure pour la visite.',
            facts: [['Adresse', 'Place du Château, 74000 Annecy'], ['Période', 'Ouvert toute l’année, sauf certains jours fériés']],
            lists: {
                'Horaires habituels': ['D’octobre à mai : 10 h – 12 h 30 et 14 h – 17 h 30', 'De juin à septembre : 10 h 30 – 18 h', 'Fermé le mardi', 'Dernière entrée : 45 minutes avant la fermeture'],
                'Tarifs indicatifs': ['Plein tarif : 6,50 €', 'Tarif réduit : 3,50 €', 'En juillet et août : 7 € plein tarif et 4 € tarif réduit', 'Gratuit pour les moins de 12 ans']
            },
            tipLabel: 'Bon plan', tip: 'Entrée gratuite le premier dimanche du mois, d’octobre à mai.',
            lat: 45.89755, lon: 6.12619, gmaps: 'Musée-Château d’Annecy',
            link: 'https://hautesavoiemontblanc-tourisme.com/offres/musee-chateau-dannecy-annecy-fr-5867326/'
        },

        {
            id: 'menthon', sec: 'chateaux', name: 'Château de Menthon-Saint-Bernard',
            cover: { color: '#ef3b3b', ink: 'light', img: 'images/activites/menthon.jpg', credit: 'Florian Pépellin, CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Menthon-Saint-Bernard_(2013).JPG' },
            desc: 'Perché sur les hauteurs du village de Menthon-Saint-Bernard, ce magnifique château domine le lac d’Annecy et les montagnes environnantes. Habité par la même famille depuis le XIe siècle, il a été construit et transformé au fil des siècles. Son architecture romantique, avec ses hautes tours, ses tourelles et ses toits pointus, lui donne des airs de château de conte de fées. Les visites guidées permettent de découvrir les pièces historiques, les meubles anciens, la bibliothèque et les jardins.',
            facts: [['Adresse', 'Allée du Château, 74290 Menthon-Saint-Bernard'], ['Durée de la visite', 'Environ 45 minutes, avec un guide'], ['Accès', 'Environ 10 km d’Annecy. Accessible en voiture, avec parking à proximité. Des transports en commun desservent également le village']],
            lists: {
                'Période d’ouverture habituelle': ['Avril, mai, juin, septembre, octobre et début novembre : vendredis, samedis, dimanches et jours fériés, de 13 h à 18 h', 'Juillet et août : tous les jours, de 10 h à 19 h', 'Ouvertures supplémentaires pendant certaines vacances scolaires'],
                'Tarifs': ['Adultes (à partir de 15 ans) : 12 €', 'Enfants de 5 à 14 ans : 6 €', 'Jardins et terrasses uniquement : 3 €', 'Gratuit pour les moins de 5 ans', 'Pas de tarif étudiant spécifique annoncé']
            },
            lat: 45.86397, lon: 6.20352, gmaps: 'Château de Menthon-Saint-Bernard',
            link: 'https://www.tourisme-haute-savoie.com/actualites-de-haute-savoie/a-visiter-en-haute-savoie/chateau-de-menthon-saint-bernard-visite-et-histoire/'
        },

        {
            id: 'palais-ile', sec: 'chateaux', name: 'Palais de l’Île', label: 'Le monument emblématique d’Annecy',
            cover: { color: '#d99bf0', ink: 'light', img: 'images/activites/palais-ile.jpg', credit: 'Tournasol7, CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Palais_de_l%27Isle_in_Annecy_04.jpg', pos: 'center 45%' },
            desc: 'Situé au cœur de la vieille ville, au milieu du canal du Thiou, le Palais de l’Île est l’un des monuments les plus emblématiques d’Annecy. Construit sur une petite île rocheuse naturelle, ses parties les plus anciennes remontent au XIIe siècle. Il a successivement servi de maison forte, de prison, de palais de justice et de centre administratif. Aujourd’hui, il accueille le Centre d’interprétation de l’architecture et du patrimoine (CIAP), où les visiteurs peuvent découvrir l’histoire de la ville, son architecture et son développement au fil des siècles.',
            facts: [['Adresse', '3 passage de l’Île, 74000 Annecy'], ['Période', 'Ouvert toute l’année, sauf certains jours fériés']],
            lists: {
                'Horaires habituels': ['D’octobre à mai : 10 h – 12 h 30 et 14 h – 17 h 30', 'De juin à septembre : 10 h 30 – 18 h', 'Fermé le mardi', 'Dernière entrée : 45 minutes avant la fermeture'],
                'Tarifs 2026': ['Plein tarif : 4 € (5 € en juillet et août)', 'Tarif réduit : 2 € (2,50 € en juillet et août)', 'Gratuit pour les moins de 12 ans et les détenteurs du Pass’Région'],
                'Billet combiné Palais de l’Île + Musée-Château': ['Plein tarif : 8 € (9 € en juillet et août)', 'Tarif réduit : 5 €']
            },
            lat: 45.89858, lon: 6.12701, gmaps: 'Palais de l’Isle, 3 passage de l’Île, Annecy',
            link: 'https://musees.annecy.fr/les-3-lieux/palais-de-lile'
        },

        {
            id: 'jardins-europe', sec: 'chateaux', name: 'Jardins de l’Europe', label: 'Pique-nique au bord du lac',
            cover: { color: '#b8f56a', ink: 'dark', img: 'images/activites/jardins-europe.jpg', credit: 'Terragio67, CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Annecy_-_jardins_de_l%27Europe_d%27Annecy_-_2026-10-04_18-54-07_001.jpg', pos: 'center 55%' }, free: true,
            desc: 'Entre l’hôtel de ville et le lac, ce grand parc ombragé est parfait pour pique-niquer, réviser ou se retrouver entre amis. Juste à côté, le Pont des Amours, construit vers 1906, enjambe le canal du Vassé et mène au Pâquier.',
            facts: [['Lieu', 'Entre l’hôtel de ville et le lac, Annecy'], ['Horaires', 'Ouvert à toute heure'], ['Tarif', 'Gratuit']],
            tipLabel: 'À savoir', tip: 'La Ville rénove le parc : une partie peut être en travaux.',
            lat: 45.89924, lon: 6.13133, gmaps: 'Jardins de l’Europe, Annecy',
            link: 'https://www.annecy-ville.fr/jardins-europe'
        },

        {
            id: 'marche', sec: 'chateaux', name: 'Marché de la vieille ville', label: 'Mardi, vendredi et dimanche matin',
            cover: { color: '#ffe94d', ink: 'dark', img: 'images/activites/marche.jpg', credit: 'Guilhem Vellut, CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:%22Very_Important_Paysan%22_@_Annecy_(7898386028).jpg', pos: 'center 40%' }, free: 'Entrée libre',
            desc: 'Trois matins par semaine, toute l’année, les étals de fruits, de légumes, de fromages et de produits savoyards s’installent dans les rues de la vieille ville. Même sans rien acheter, c’est une jolie balade.',
            facts: [['Jours', 'Mardi, vendredi et dimanche matin, toute l’année'], ['Horaires', 'De 6 h à 13 h (13 h 30 le dimanche), selon la Ville'], ['Lieu', 'Vieille ville, à l’angle de la rue Sainte-Claire et de la rue de la République'], ['Tarif', 'Entrée libre']],
            lat: 45.89822, lon: 6.12385, gmaps: 'Marché de la vieille ville, rue Sainte-Claire, Annecy',
            link: 'https://www.annecy-ville.fr/ville-annecy/les-marches-dannecy/'
        },

        /* ---------- 6. Spectacles et expos ---------- */
        {
            id: 'bonlieu', sec: 'spectacles', name: 'Bonlieu', label: 'Scène nationale',
            cover: { color: '#b8f56a', ink: 'dark', img: 'images/activites/bonlieu.jpg', credit: 'Guilhem Vellut, CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Bonlieu_@_Annecy_(35501202375).jpg' },
            desc: 'Le grand lieu culturel du centre d’Annecy ! Bonlieu propose une programmation variée tout au long de l’année : théâtre, danse, musique, cirque et spectacles contemporains. Des représentations et des créations sont proposées dans plusieurs salles, avec parfois des événements hors les murs et des installations artistiques dans la ville.',
            facts: [['Adresse', '1 rue Jean-Jaurès, 74000 Annecy']],
            lat: 45.90187, lon: 6.12800, gmaps: 'Bonlieu Scène nationale, 1 rue Jean-Jaurès, Annecy',
            link: 'https://bonlieu-annecy.com/'
        },

        {
            id: 'carres', sec: 'spectacles', name: 'Les Carrés', label: 'Centre social et culturel',
            cover: { color: '#8b5cf6', ink: 'light', icon: 'masks' },
            desc: 'Une association socioculturelle située à Annecy-le-Vieux, qui propose une programmation conviviale et accessible à tous. On y retrouve des concerts, des spectacles de théâtre et de danse, des événements familiaux, des ateliers et des festivals, notamment Jazz aux Carrés en novembre et Tout Feu Tout Femme en octobre. C’est aussi un lieu où participer à des activités culturelles et rencontrer d’autres habitants.',
            facts: [['Adresse', '43 avenue des Carrés, 74940 Annecy']],
            lat: 45.91600, lon: 6.14880, gmaps: 'Les Carrés, 43 avenue des Carrés, Annecy',
            link: 'https://lescarres-asso.com/'
        }
    ],

    tipsIntro: 'Pour profiter d’Annecy sans vider son compte',
    tips: [
        'Vérifiez toujours dates, horaires et tarifs sur le site officiel avant de vous déplacer.',
        'Montrez votre carte étudiante : de nombreux lieux ont un tarif réduit.',
        'Profitez des gratuités, comme le premier dimanche du mois au Musée-Château d’Annecy (octobre à mai).',
        'Réservez à l’avance pour les festivals, les spectacles et le parapente.',
        'Pour rentrer le soir, consultez les horaires du bus.',
        'Au cinéma, comparez le tarif normal, le tarif étudiant et la carte de plusieurs entrées.',
        'Pendant les grands festivals, la ville est très fréquentée. Les bus, les parkings et les logements sont plus chargés que d’habitude. Prévoyez vos trajets et vos billets à l’avance.',
        'L’office de tourisme recense toutes les salles de la région, pratique pour comparer les programmes : <a href="https://www.lac-annecy.com/activites/cinemas/" target="_blank" rel="noopener">lac-annecy.com/activites/cinemas</a>',
        'Demandez toujours le tarif étudiant à la caisse.'
    ]
};