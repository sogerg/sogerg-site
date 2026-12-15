// Liste des applications à afficher sur le site.
// Pour ajouter un lien de store une fois l'app publiée : renseigner ios / android ci-dessous.
// Pour ajouter une nouvelle application : dupliquer un bloc et l'ajouter au tableau.
// Seulement les apps EN VENTE (décision du 12/10/2026) : jamais d'app à venir. Ajouter le bloc le jour de la mise en vente.
// Retirées : les apps refusées ou mises de côté, et Whiskey / Liquor, fusionnées dans Cave & Chai.
// Liens Android : null tant que le compte Google Play n'est pas rétabli.

const APPS = [
  {
    name: "Garland Studio",
    tagline: "Arches et guirlandes de ballons",
    description:
      "Dessinez au doigt l'arche ou la guirlande, envoyez la maquette au client avec votre logo, puis sortez le comptage des ballons par taille et couleur, la liste de prélèvement et le devis.",
    icon: "assets/icons/garlandstudio.png",
    links: {
      ios: "https://apps.apple.com/app/id6847140804",
      android: null
    }
  },
  {
    name: "Antique Clock Identifier",
    tagline: "Horloges et pendules anciennes",
    description:
      "Photographiez le cadran, la caisse et la platine du mouvement : type, fabricant, période probable, indices d'originalité et valeur indicative. Avec aide au réglage du tic-tac et carnet d'entretien.",
    icon: "assets/icons/antiqueclock.png",
    links: {
      ios: "https://apps.apple.com/app/id6846485850",
      android: null
    }
  },
  {
    name: "Camper Weight",
    tagline: "Poids camping-car et caravane",
    description:
      "Charge utile, PTAC et charge de chaque essieu en direct, objet par objet, avant de partir. Pesées, attelage et règles par pays. Tout reste sur votre téléphone.",
    icon: "assets/icons/camperweight.png",
    links: {
      ios: "https://apps.apple.com/app/id6845977424",
      android: null
    }
  },
  {
    name: "Calcul Béton",
    tagline: "Dosage, dalle et volumes de coulage",
    description:
      "Dosages, volumes de coulage, devis et carnet de chantier pour les professionnels du bâtiment.",
    icon: "assets/icons/beton.png",
    links: {
      ios: "https://apps.apple.com/app/id6786003871",
      android: null
    }
  },
  {
    name: "TempoJump",
    tagline: "L'application des cavaliers",
    description:
      "Foulées, contrats et suivi des parcours d'obstacles pour cavaliers et entraîneurs.",
    icon: "assets/icons/tempojump.png",
    links: {
      ios: "https://apps.apple.com/app/id6789875302",
      android: null
    }
  },
  {
    name: "Cave & Chai",
    tagline: "Votre cave à vin, whisky et spiritueux",
    description:
      "Photographiez une étiquette pour inventorier vos bouteilles, suivre leur valeur, leur état et le bon moment pour les ouvrir.",
    icon: "assets/icons/cellar.png",
    links: {
      ios: "https://apps.apple.com/app/id6796832297",
      android: null
    }
  },
  {
    name: "Graphique Cours Or & Argent",
    tagline: "Le cours de l'or et de l'argent en direct",
    description:
      "Graphiques en direct, alertes de prix et valeur de vos métaux précieux dans votre devise.",
    icon: "assets/icons/goldchart.png",
    links: {
      ios: "https://apps.apple.com/app/id6808310679",
      android: null
    }
  },
  {
    name: "Checkout Proof",
    tagline: "L'état des lieux, entrée et sortie",
    description:
      "État des lieux pour location saisonnière, longue durée ou véhicule : photos datées, signatures et comparaison entrée / sortie en PDF.",
    icon: "assets/icons/checkout.png",
    links: {
      ios: "https://apps.apple.com/app/id6812844356",
      android: null
    }
  },
  {
    name: "Valeur Guitare",
    tagline: "La valeur de vos instruments",
    description:
      "Identifiez une guitare ou une basse : valeur honnête, état et recherche du numéro de série.",
    icon: "assets/icons/instrument.png",
    links: {
      ios: "https://apps.apple.com/app/id6808241717",
      android: null
    }
  },
  {
    name: "Fissures maison",
    tagline: "Suivi des fissures et CatNat sécheresse",
    description:
      "Relevés datés de vos fissures, statut de catastrophe naturelle de votre commune avec le délai de déclaration, et dossiers PDF pour la mairie, l'assureur et l'expert.",
    icon: "assets/icons/fissures.png",
    links: {
      ios: "https://apps.apple.com/app/id6821975864",
      android: null
    }
  },
  {
    name: "Crossday",
    tagline: "Jours de télétravail des frontaliers",
    description:
      "Un geste par jour, et vous voyez les jours restants avant les seuils fiscal et social de votre paire de pays, chacun avec sa source et sa date. Relevé PDF et CSV pour l'employeur.",
    icon: "assets/icons/crossday.png",
    links: {
      ios: "https://apps.apple.com/app/id6829536909",
      android: null
    }
  },
  {
    name: "Pumio",
    tagline: "Pompe à chaleur et climatisation",
    description:
      "Du relevé de chantier à l'attestation d'entretien : note de dimensionnement, mise en service signée, carnet F-Gas, rappels et exports CSV. Sans compte, hors ligne.",
    icon: "assets/icons/pumio.png",
    links: {
      ios: "https://apps.apple.com/app/id6833186978",
      android: null
    }
  },
  {
    name: "Cavage",
    tagline: "Truffes par arbre, par chien",
    description:
      "Touchez l'arbre où le chien marque, pesez la truffe, passez au suivant. Voyez quels arbres produisent, saison après saison. Le plan reste sur votre téléphone.",
    icon: "assets/icons/cavage.png",
    links: {
      ios: "https://apps.apple.com/app/id6835542452",
      android: null
    }
  },
  {
    name: "Bassin Registre",
    tagline: "Carnet sanitaire piscine & ECS",
    description:
      "Le carnet sanitaire des piscines de campings, hôtels, gîtes et résidences : relevés chlore et pH horodatés matin et soir, seuils affichés avec leur source, registre légionelles et PDF prêt pour le contrôle, même sans réseau au local technique.",
    icon: "assets/icons/bassinregistre.png",
    links: {
      ios: "https://apps.apple.com/app/id6840074870",
      android: null
    }
  },
  {
    name: "Sprayfolio",
    tagline: "Registre phytosanitaire",
    description:
      "Chaque traitement noté au bord du champ en quatre étapes : produit, parcelles, dose, date. Le délai avant récolte s'affiche, les corrections restent tracées et le registre s'exporte en CSV, JSON ou PDF. Sans compte, données sur votre téléphone.",
    icon: "assets/icons/sprayfolio.png",
    links: {
      ios: "https://apps.apple.com/app/id6844235634",
      android: null
    }
  },
  {
    name: "Pirso",
    tagline: "Carnet de tir du chasseur",
    description:
      "Le carnet de tir du chasseur : tests de tir par pays, séances chronométrées, munitions avec ou sans plomb, trajectoire calculée depuis le tableau de la boîte, et le carnet de chaque arme en PDF. Tout reste sur votre téléphone.",
    icon: "assets/icons/pirso.png",
    links: {
      ios: "https://apps.apple.com/app/id6821452456",
      android: null
    }
  },
  {
    name: "Sunparity",
    tagline: "Production solaire réelle vs prévue",
    description:
      "Vos panneaux produisent-ils ce qu'ils devraient ? Décrivez l'installation une fois, saisissez ou photographiez vos relevés : l'app compare la production réelle à celle attendue avec l'ensoleillement réel de la période. Toiture ou centrale de balcon, toutes marques, sans compte.",
    icon: "assets/icons/sunparity.png",
    links: {
      ios: "https://apps.apple.com/app/id6844725676",
      android: null
    }
  },
  {
    name: "Boulodrome",
    tagline: "Concours de pétanque : tirage et poules",
    description:
      "Organisez votre concours de pétanque sur un téléphone ou une tablette : inscriptions, tirage vérifiable, poules, système suisse, concours en parties, terrains, scores et feuille de résultats en PDF. Sans compte et hors ligne.",
    icon: "assets/icons/boulodrome.png",
    links: {
      ios: "https://apps.apple.com/app/id6845786849",
      android: null
    }
  },
  {
    name: "Inklot",
    tagline: "Consentement tatouage et registre des encres",
    description:
      "La fiche de consentement du salon de tatouage, signée par le client sur la tablette dans sa langue, avec le questionnaire de santé, chaque lot d'encre noté et un registre qui retrouve qui a reçu quel lot. Tatouage, maquillage permanent et piercing.",
    icon: "assets/icons/inklot.png",
    links: {
      ios: "https://apps.apple.com/app/id6845413423",
      android: null
    }
  },
  {
    name: "Bergerie",
    tagline: "Registre d'élevage chèvres et moutons",
    description:
      "Le registre d'élevage des petits détenteurs de chèvres et de moutons : boucles à poser, mouvements à notifier, recensement, traitements et temps d'attente, avec le registre en PDF à imprimer. Tout reste sur votre téléphone.",
    icon: "assets/icons/bergerie.png",
    links: {
      ios: "https://apps.apple.com/app/id6845052726",
      android: null
    }
  },
  {
    name: "Jinwire",
    tagline: "Carnet de bonsaï",
    description:
      "Vos bonsaïs, leurs ligatures et leurs travaux au bon moment : un rappel pour contrôler le fil avant qu'il ne marque l'écorce, la branche repérée sur la photo, un calendrier par espèce qui cite ses sources et deux photos datées côte à côte.",
    icon: "assets/icons/jinwire.png",
    links: {
      ios: "https://apps.apple.com/app/id6843786689",
      android: null
    }
  },
  {
    name: "Clubtally",
    tagline: "Valeur occasion des clubs de golf",
    description:
      "Photographiez la tête et l'étiquette du shaft : Clubtally identifie le club, note son état zone par zone et estime ce qu'il vaut entre particuliers et en reprise magasin. Inventaire du sac, écarts de loft et fiche PDF à joindre à une annonce.",
    icon: "assets/icons/clubtally.png",
    links: {
      ios: "https://apps.apple.com/app/id6842865923",
      android: null
    }
  },
  {
    name: "Knotwise",
    tagline: "Planificateur de macramé",
    description:
      "Empilez les bandes de votre pièce, nœud par nœud, et Knotwise calcule la longueur de corde à couper pour chaque brin, tête d'alouette comprise. Notes, photos et unités métriques ou impériales, sans compte ni réseau.",
    icon: "assets/icons/knotwise.png",
    links: {
      ios: "https://apps.apple.com/app/id6842607147",
      android: null
    }
  },
  {
    name: "Regatta Scorer",
    tagline: "Chrono, ratings et classement",
    description:
      "Lancez le départ, pointez chaque bateau sur la ligne et publiez le classement de la série depuis le bateau comité. Temps compensés, points selon les Règles de course à la voile, sans réseau ni compte.",
    icon: "assets/icons/regattascorer.png",
    links: {
      ios: "https://apps.apple.com/app/id6842168179",
      android: null
    }
  },
  {
    name: "Next Volume",
    tagline: "Le tome suivant de vos séries",
    description:
      "Next Volume estime quand le prochain tome de chacune de vos séries devrait sortir, d'après le rythme des tomes que vous avez déjà. Mangas, BD et comics sur une seule étagère, avec « Je l'ai déjà ? » en boutique pour éviter les doublons.",
    icon: "assets/icons/nextvolume.png",
    links: {
      ios: "https://apps.apple.com/app/id6838489812",
      android: null
    }
  },
  {
    name: "Brushline",
    tagline: "Le débroussaillement obligatoire, sur le cadastre",
    description:
      "Tracez la zone à débroussailler autour de votre maison sur le plan cadastral, voyez les parts des voisins, l'échéance et le danger du jour, puis préparez lettres et dossier photo. Seul l'arrêté préfectoral ou municipal fait foi.",
    icon: "assets/icons/brushline.png",
    links: {
      ios: "https://apps.apple.com/app/id6837874389",
      android: null
    }
  },
  {
    name: "Colregs Trainer",
    tagline: "Les feux de navigation, appris pour de bon",
    description:
      "Feux de nuit, marques de jour, signaux sonores, balisage IALA A et B et situations « qui doit s'écarter » : chaque carte revient au bon moment grâce à la répétition espacée, avec un examen blanc chronométré.",
    icon: "assets/icons/colregs.png",
    links: {
      ios: "https://apps.apple.com/app/id6837507147",
      android: null
    }
  },
  {
    name: "Potlife",
    tagline: "La résine époxy, du mélange au démoulage",
    description:
      "Volume du moule, dosage partie A et partie B au volume ou au poids, puis les rappels de chaque étape de cure jusqu'au démoulage. Le carnet de vos coulées reste sur votre téléphone.",
    icon: "assets/icons/potlife.png",
    links: {
      ios: "https://apps.apple.com/app/id6836982118",
      android: null
    }
  },
  {
    name: "Hide & Stitch",
    tagline: "Le cuir, calculé avant la coupe",
    description:
      "Épaisseur, surface de peau, longueur de fil au point sellier, lanières : les chiffres avant de poser la lame, puis le carnet de chaque projet. Tout reste sur votre téléphone.",
    icon: "assets/icons/hidestitch.png",
    links: {
      ios: "https://apps.apple.com/app/id6836551666",
      android: null
    }
  },
  {
    name: "Table Score",
    tagline: "Le compteur de la table",
    description:
      "Tarot, Belote, Coinche, Yam's et tous vos jeux, calculés juste, sans pub et sans connexion.",
    icon: "assets/icons/tablescore.png",
    links: {
      ios: "https://apps.apple.com/app/id6824197989",
      android: null
    }
  },
  {
    name: "Triathlon Race Log",
    tagline: "Courses, chronos et records",
    description:
      "Saison finie ? Vos séances déjà enregistrées deviennent des pages de course, un compte-rendu et votre livre de saison. Sans compte, tout reste sur le téléphone.",
    icon: "assets/icons/triathlon.png",
    links: {
      ios: "https://apps.apple.com/app/id6819398567",
      android: null
    }
  }
];
