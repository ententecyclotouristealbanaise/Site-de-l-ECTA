// ============================================================
//  ECTA SAINT-ALBAN – FICHIER DE CONTENU
//  Modifiez CE fichier chaque semaine, pas index.html !
// ============================================================

const ECTA_DATA = {

  // ----------------------------------------------------------
  // MOT DE PASSE LICENCIÉS
  // Changez uniquement la valeur entre guillemets
  // Communiquez ce code à vos licenciés chaque saison
  // ----------------------------------------------------------
  motDePasse: "ecta2025",

  // ----------------------------------------------------------
  // ACTUALITÉS DE LA SEMAINE (3 max)
  // Pour ajouter : copiez un bloc { ... } et collez-le
  // Pour supprimer : effacez le bloc { ... } correspondant
  // ----------------------------------------------------------
  actualites: [
    {
      date: "Dimanche 23 février 2025",
      titre: "Sortie du dimanche – Circuit des Caps",
      texte: "Rendez-vous à 9h00 devant la salle des fêtes. Parcours de 75 km prévu, niveau intermédiaire. Prévoir coupe-vent et ravitaillement.",
      tag: "Sortie",
      image: ""   // ex: "images/sortie-caps.jpg" ou laisser vide ""
    },
    {
      date: "Samedi 22 février 2025",
      titre: "Permanence inscriptions Rando de la Flora",
      texte: "Les inscriptions pour la Rando de la Flora sont ouvertes ! Venez vous inscrire lors de la permanence au local du club de 10h à 12h.",
      tag: "Rando",
      image: ""
    },
    {
      date: "Vendredi 21 février 2025",
      titre: "Résultats Brevet 200 km – Bravo à nos licenciés !",
      texte: "Toutes nos félicitations aux 8 membres de l'ECTA qui ont validé le Brevet Régional 200 km ce week-end. Belle performance collective !",
      tag: "Brevet",
      image: "images/brevet-200.jpg"
    }
  ],

  // ----------------------------------------------------------
  // AGENDA – SORTIES ET CIRCUITS
  // iframe : collez ici le lien src="..." de l'intégration Openrunner
  //   → Sur Openrunner : ouvrez votre circuit
  //   → Cliquez "Partager" puis "Intégrer"
  //   → Copiez uniquement l'URL dans src="CETTE_PARTIE"
  // Si pas encore de circuit : laissez iframe: ""
  // ----------------------------------------------------------
  agenda: [
    {
      date: "Dim. 23 fév.",
      titre: "Circuit des Caps – Saint-Brieuc",
      distance: "75 km",
      niveau: "Intermédiaire",
      type: "sortie",   // sortie | rando | brevet | competition
      description: "Départ salle des fêtes à 9h00. Belle boucle vers la côte avec vue sur la baie.",
      iframe: "https://www.openrunner.com/route-details/XXXXXXX"
    },
    {
      date: "Sam. 1 mars",
      titre: "Rando de la Flora – Saint-Alban",
      distance: "40 / 70 / 100 km",
      niveau: "Tous niveaux",
      type: "rando",
      description: "La grande randonnée annuelle du club ! Trois parcours au choix. Ravitaillements sur le parcours.",
      iframe: "https://www.openrunner.com/route-details/XXXXXXX"
    },
    {
      date: "Dim. 2 mars",
      titre: "Sortie Dimanche – Côte de Granit Rose",
      distance: "90 km",
      niveau: "Confirmé",
      type: "sortie",
      description: "Magnifique parcours longeant la côte. Prévoir des jambes solides pour les côtes !",
      iframe: ""
    },
    {
      date: "Sam. 8 mars",
      titre: "Brevet 300 km FFCT – Départ Lamballe",
      distance: "300 km",
      niveau: "Expert",
      type: "brevet",
      description: "Brevet officiel FFCT. Contrôles de passage obligatoires. Inscription préalable requise.",
      iframe: ""
    },
    {
      date: "Dim. 9 mars",
      titre: "Circuit du Penthièvre",
      distance: "60 km",
      niveau: "Débutant",
      type: "sortie",
      description: "Idéal pour les nouveaux membres. Terrain plat, allure tranquille.",
      iframe: "https://www.openrunner.com/route-details/XXXXXXX"
    },
    {
      date: "Dim. 16 mars",
      titre: "Cyclosportive La Mélodie du Bonheur",
      distance: "120 km",
      niveau: "Confirmé",
      type: "competition",
      description: "Cyclosportive régionale. Inscription individuelle sur le site de l'organisateur.",
      iframe: ""
    },
    {
      date: "Sam. 22 mars",
      titre: "Sortie nocturne – Baie de Saint-Brieuc",
      distance: "45 km",
      niveau: "Tous niveaux",
      type: "sortie",
      description: "Sortie spéciale équinoxe ! Éclairage obligatoire. Ambiance garantie.",
      iframe: ""
    },
    {
      date: "Dim. 30 mars",
      titre: "Brevet 200 km Printemps",
      distance: "200 km",
      niveau: "Intermédiaire",
      type: "brevet",
      description: "Brevet de printemps. Départ à 6h00. Homologation FFCT.",
      iframe: ""
    }
  ],

  // ----------------------------------------------------------
  // GALERIE PHOTOS – ALBUMS
  // 1. Créez un dossier dans images/ sur GitHub
  // 2. Glissez-déposez vos photos dedans
  // 3. Ajoutez un bloc album ici
  // ----------------------------------------------------------
  galerie: [
    {
      titre: "Rando de la Flora 2024",
      couverture: "images/flora-2024/photo1.jpg",
      photos: [
        "images/flora-2024/photo1.jpg",
        "images/flora-2024/photo2.jpg",
        "images/flora-2024/photo3.jpg",
        "images/flora-2024/photo4.jpg"
      ]
    },
    {
      titre: "Côte de Granit Rose – Mars 2024",
      couverture: "images/granit-rose-2024/photo1.jpg",
      photos: [
        "images/granit-rose-2024/photo1.jpg",
        "images/granit-rose-2024/photo2.jpg",
        "images/granit-rose-2024/photo3.jpg"
      ]
    },
    {
      titre: "Repas de fin d'année 2024",
      couverture: "images/repas-2024/photo1.jpg",
      photos: [
        "images/repas-2024/photo1.jpg",
        "images/repas-2024/photo2.jpg"
      ]
    }
  ]

};
// ============================================================
//  FIN DU FICHIER
// ============================================================
