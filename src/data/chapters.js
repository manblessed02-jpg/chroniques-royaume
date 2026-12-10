export const CHAPTERS_NATIVE = [
  {
    id: 'choc-titans',
    emoji: '🗡️',
    image: './images/chapitre-1-titans.jpg',
    name: { fr: 'Le Choc des Titans', en: 'The Clash of Titans' },
    desc: { fr: "Un colosse défie une armée entière dans la vallée d'Éla...", en: 'A colossus defies an entire army in the Valley of Elah...' },
    intro: {
      fr: "Une armée entière est paralysée par la peur. Un colosse de près de trois mètres, cuirassé de bronze, lance son défi depuis quarante jours. Alors que les plus vaillants reculent, un jeune berger s'avance dans la vallée...",
      en: "An entire army is paralyzed by fear. A colossus clad in bronze has shouted his challenge for forty days. While seasoned warriors retreat, a young shepherd steps into the valley..."
    },
    questions: [
      {
        text: { fr: "Quel est le nom du géant qui défie l'armée ?", en: 'What is the name of the giant defying the army?' },
        choices: [
          { text: { fr: 'Goliath', en: 'Goliath' }, correct: true, feedback: { fr: 'Exact ! Le champion philistin de Gath.', en: 'Correct! The Philistine champion of Gath.' } },
          { text: { fr: 'Samson', en: 'Samson' }, correct: false, feedback: { fr: "Samson était un juge d'Israël, pas ce géant.", en: 'Samson was a judge of Israel, not this giant.' } },
          { text: { fr: 'Og de Basan', en: 'Og of Bashan' }, correct: false, feedback: { fr: "Un autre roi géant, mais d'une époque plus ancienne.", en: 'Another giant king, from an earlier era.' } }
        ],
        verse: { fr: '« Fortifie-toi et prends courage, ne crains point. » — Josué 1:9', en: '"Be strong and courageous, do not be afraid." — Joshua 1:9' }
      },
      {
        text: { fr: "Avec quelle arme David choisit-il d'affronter le géant ?", en: 'Which weapon does David choose to face the giant?' },
        choices: [
          { text: { fr: "L'armure et l'épée du roi Saül", en: "King Saul's armor and sword" }, correct: false, feedback: { fr: "Il l'essaya mais l'ôta, trop lourde pour lui.", en: 'He tried it on, then took it off—too heavy.' } },
          { text: { fr: 'Une fronde et cinq pierres polies', en: 'A sling and five smooth stones' }, correct: true, feedback: { fr: "Oui ! L'arme simple du berger, guidée par la foi.", en: "Yes! The shepherd's humble weapon, guided by faith." } },
          { text: { fr: 'Un arc de bronze', en: 'A bronze bow' }, correct: false, feedback: { fr: "Non, David s'est avancé avec son bâton et sa fronde.", en: 'No, David stepped forward with his staff and sling.' } }
        ],
        verse: { fr: "« L'Éternel ne sauve ni par l'épée ni par la lance ; la bataille appartient à l'Éternel. » — 1 Samuel 17:47", en: '"The Lord does not save by sword or spear; the battle is the Lord\'s." — 1 Samuel 17:47' }
      },
      {
        text: { fr: 'Où la pierre de David atteint-elle Goliath ?', en: "Where does David's stone strike Goliath?" },
        choices: [
          { text: { fr: 'Au front', en: 'On the forehead' }, correct: true, feedback: { fr: "Précision parfaite : le géant s'effondre face contre terre.", en: 'Exact strike: the giant falls face down.' } },
          { text: { fr: 'Sur son bouclier', en: 'On his shield' }, correct: false, feedback: { fr: "La pierre a trouvé l'ouverture au-dessus de son armure.", en: 'The stone found the opening above his armor.' } },
          { text: { fr: "À l'épaule", en: 'On the shoulder' }, correct: false, feedback: { fr: 'Non, elle a frappé directement son front.', en: 'No, it struck him straight on the forehead.' } }
        ],
        verse: { fr: "« Tu marches contre moi avec l'épée, mais moi je marche contre toi au nom de l'Éternel. » — 1 Samuel 17:45", en: '"You come against me with sword, but I come against you in the name of the Lord." — 1 Samuel 17:45' }
      }
    ],
    reward: {
      gems: 40,
      badge: { id: 'courageux', emoji: '🦁', name: { fr: 'Sceau du Courage', en: 'Seal of Courage' } },
      encouragement: { fr: "La foi d'un seul berger a renversé la peur d'une armée entière.", en: 'The faith of one shepherd overturned the fear of an entire army.' }
    }
  },
  {
    id: 'silence-mer',
    emoji: '🌊',
    image: './images/chapitre-2-mer.jpg',
    name: { fr: 'Le Silence au Milieu de la Mer', en: 'Silence in the Middle of the Sea' },
    desc: { fr: 'Un navire pris dans la fureur des flots et un appel impossible à fuir...', en: 'A ship caught in furious waves and a calling impossible to flee...' },
    intro: {
      fr: "Un prophète tente de fuir sa mission en embarquant vers Tarsis. Mais la mer se soulève avec une violence inouïe. Tandis que l'équipage lutte pour survivre, le vent attend une seule parole...",
      en: 'A prophet tries to flee his calling by boarding a ship for Tarshish. Suddenly the sea erupts with fierce violence. As the crew fights to survive, the storm awaits a single confession...'
    },
    questions: [
      {
        text: { fr: 'Quel est le nom de ce prophète fugitif ?', en: 'What is the name of this fleeing prophet?' },
        choices: [
          { text: { fr: 'Jonas', en: 'Jonah' }, correct: true, feedback: { fr: 'Exact ! Envoyé vers la grande ville de Ninive.', en: 'Correct! Sent toward the great city of Nineveh.' } },
          { text: { fr: 'Élie', en: 'Elijah' }, correct: false, feedback: { fr: 'Élie est le prophète du mont Carmel, pas de cette traversée.', en: 'Elijah is the prophet of Mount Carmel, not this voyage.' } },
          { text: { fr: 'Amos', en: 'Amos' }, correct: false, feedback: { fr: "Non, il s'agit bien de Jonas.", en: 'No, this is Jonah.' } }
        ],
        verse: { fr: "« Dans ma détresse, j'ai invoqué l'Éternel, et il m'a exaucé. » — Jonas 2:3", en: '"In my distress I called to the Lord, and he answered me." — Jonah 2:2' }
      },
      {
        text: { fr: 'Combien de temps demeure-t-il dans le grand poisson ?', en: 'How long does he remain inside the great fish?' },
        choices: [
          { text: { fr: 'Une seule nuit', en: 'A single night' }, correct: false, feedback: { fr: 'Bien plus longtemps dans les profondeurs.', en: 'Much longer in the depths.' } },
          { text: { fr: 'Trois jours et trois nuits', en: 'Three days and three nights' }, correct: true, feedback: { fr: "Oui ! Trois jours de prière avant d'être ramené sur le rivage.", en: 'Yes! Three days of prayer before reaching the shore.' } },
          { text: { fr: 'Quarante jours', en: 'Forty days' }, correct: false, feedback: { fr: "Quarante jours, c'est le délai laissé à Ninive.", en: 'Forty days was the warning given to Nineveh.' } }
        ],
        verse: { fr: "« Le salut vient de l'Éternel. » — Jonas 2:10", en: '"Salvation comes from the Lord." — Jonah 2:9' }
      },
      {
        text: { fr: 'Vers quelle ville devait-il finalement porter le message ?', en: 'To which city was he finally sent to carry the message?' },
        choices: [
          { text: { fr: 'Babylone', en: 'Babylon' }, correct: false, feedback: { fr: "Non, c'était la capitale assyrienne au nord.", en: 'No, it was the Assyrian capital to the north.' } },
          { text: { fr: 'Ninive', en: 'Nineveh' }, correct: true, feedback: { fr: 'Exact ! La ville entière se repentit à son appel.', en: 'Correct! The entire city repented at his call.' } },
          { text: { fr: 'Damas', en: 'Damascus' }, correct: false, feedback: { fr: 'Non, sa mission était pour Ninive.', en: 'No, his mission was to Nineveh.' } }
        ],
        verse: { fr: '« Tu es un Dieu compatissant et miséricordieux, lent à la colère. » — Jonas 4:2', en: '"You are a gracious and compassionate God, slow to anger." — Jonah 4:2' }
      }
    ],
    reward: {
      gems: 45,
      badge: { id: 'tempete', emoji: '⚓', name: { fr: "Sceau de l'Ancre", en: 'Seal of the Anchor' } },
      encouragement: { fr: 'Même au cœur de la tempête, la grâce ouvre un chemin vers le rivage.', en: 'Even in the heart of the storm, grace opens a path back to shore.' }
    }
  },
  {
    id: 'fournaise-or',
    emoji: '🔥',
    image: './images/chapitre-3-fournaise.jpg',
    name: { fr: "La Fournaise d'Or", en: 'The Golden Furnace' },
    desc: { fr: "Trois compagnons refusent de plier le genou devant la statue d'or...", en: 'Three companions refuse to bow before the golden statue...' },
    intro: {
      fr: "À Babylone, le roi dresse une immense statue d'or et ordonne à tous de se prosterner. Trois jeunes fidèles restent debout. Jetés dans une fournaise chauffée sept fois plus qu'à l'ordinaire, ils ne sont pourtant pas seuls dans les flammes...",
      en: 'In Babylon, the king erects a towering golden statue and commands everyone to bow. Three faithful friends remain standing. Cast into a furnace heated seven times hotter, they are not alone in the flames...'
    },
    questions: [
      {
        text: { fr: 'Quels sont les noms babyloniens des trois compagnons ?', en: 'What are the Babylonian names of the three companions?' },
        choices: [
          { text: { fr: 'Schadrac, Méschac et Abed-Nego', en: 'Shadrach, Meshach, and Abednego' }, correct: true, feedback: { fr: "Exact ! Fidèles jusqu'au cœur du feu.", en: 'Correct! Faithful even in the heart of the fire.' } },
          { text: { fr: 'Pierre, Jacques et Jean', en: 'Peter, James, and John' }, correct: false, feedback: { fr: 'Ce sont des apôtres du Nouveau Testament.', en: 'Those are apostles from the New Testament.' } },
          { text: { fr: 'Abraham, Isaac et Jacob', en: 'Abraham, Isaac, and Jacob' }, correct: false, feedback: { fr: 'Ce sont les patriarches, bien avant Babylone.', en: 'Those are the patriarchs, long before Babylon.' } }
        ],
        verse: { fr: '« Notre Dieu que nous servons peut nous délivrer de la fournaise ardente. » — Daniel 3:17', en: '"The God we serve is able to deliver us from the blazing furnace." — Daniel 3:17' }
      },
      {
        text: { fr: 'Combien de personnes le roi voit-il marcher au milieu du feu ?', en: 'How many figures does the king see walking in the fire?' },
        choices: [
          { text: { fr: 'Deux', en: 'Two' }, correct: false, feedback: { fr: 'Il en voit plus que ceux qui y ont été jetés.', en: 'He sees more than were thrown in.' } },
          { text: { fr: 'Quatre', en: 'Four' }, correct: true, feedback: { fr: 'Oui ! Quatre hommes déliés qui marchent sans souffrir.', en: 'Yes! Four unbound figures walking unharmed.' } },
          { text: { fr: 'Sept', en: 'Seven' }, correct: false, feedback: { fr: "Sept, c'était l'intensité de la fournaise.", en: 'Seven was how much hotter the furnace was heated.' } }
        ],
        verse: { fr: '« Si tu traverses le feu, tu ne te brûleras pas. » — Ésaïe 43:2', en: '"When you walk through the fire, you will not be burned." — Isaiah 43:2' }
      }
    ],
    reward: {
      gems: 50,
      badge: { id: 'flamme', emoji: '🔥', name: { fr: 'Sceau du Feu Pur', en: 'Seal of Pure Flame' } },
      encouragement: { fr: "Le feu qui devait détruire n'a brisé que leurs liens.", en: 'The fire meant to destroy only burned away their chains.' }
    }
  },
  {
    id: 'fosse-lions',
    emoji: '🌙',
    image: './images/chapitre-4-lions.jpg',
    name: { fr: 'La Fosse aux Lions', en: "The Lions' Den" },
    desc: { fr: 'Une prière silencieuse sous le clair de lune face aux fauves apaisés...', en: 'A quiet prayer beneath the moonlight among calmed lions...' },
    intro: {
      fr: "Piégé par un décret royal qui interdit toute prière pendant trente jours, un conseiller intègre continue d'ouvrir sa fenêtre vers Jérusalem. Condamné à passer la nuit dans la fosse aux lions, il place sa confiance dans le ciel...",
      en: "Trapped by a royal decree forbidding prayer for thirty days, an upright advisor continues opening his window toward Jerusalem. Sentenced to a night in the lions' den, he places his trust in heaven..."
    },
    questions: [
      {
        text: { fr: 'Qui est ce serviteur fidèle jeté dans la fosse ?', en: 'Who is this faithful servant cast into the den?' },
        choices: [
          { text: { fr: 'Daniel', en: 'Daniel' }, correct: true, feedback: { fr: 'Exact ! Aucun défaut ne put être trouvé en lui.', en: 'Correct! No fault could be found in him.' } },
          { text: { fr: 'Joseph', en: 'Joseph' }, correct: false, feedback: { fr: 'Joseph fut jeté dans une citerne en Égypte, pas chez les lions.', en: "Joseph was cast into a cistern, not a lions' den." } },
          { text: { fr: 'Néhémie', en: 'Nehemiah' }, correct: false, feedback: { fr: 'Néhémie reconstruisit les murailles de Jérusalem.', en: 'Nehemiah rebuilt the walls of Jerusalem.' } }
        ],
        verse: { fr: '« Mon Dieu a envoyé son ange et fermé la gueule des lions. » — Daniel 6:23', en: '"My God sent his angel, and he shut the mouths of the lions." — Daniel 6:22' }
      },
      {
        text: { fr: 'Combien de fois par jour Daniel avait-il coutume de prier ?', en: 'How many times a day was Daniel accustomed to pray?' },
        choices: [
          { text: { fr: 'Une fois par semaine', en: 'Once a week' }, correct: false, feedback: { fr: 'Sa fidélité était quotidienne et constante.', en: 'His faithfulness was daily and constant.' } },
          { text: { fr: 'Trois fois par jour', en: 'Three times a day' }, correct: true, feedback: { fr: 'Oui ! À genoux, matin, midi et soir.', en: 'Yes! On his knees, morning, noon, and evening.' } },
          { text: { fr: 'Douze fois par jour', en: 'Twelve times a day' }, correct: false, feedback: { fr: "Non, l'Écriture mentionne trois fois par jour.", en: 'No, Scripture mentions three times a day.' } }
        ],
        verse: { fr: '« Il délivre et il sauve, il opère des signes et des prodiges. » — Daniel 6:28', en: '"He rescues and he saves; he performs signs and wonders." — Daniel 6:27' }
      }
    ],
    reward: {
      gems: 60,
      badge: { id: 'veilleur', emoji: '👑', name: { fr: 'Sceau du Veilleur', en: 'Seal of the Watcher' } },
      encouragement: { fr: 'La constance dans la paix est plus forte que tous les rugissements.', en: 'Steadfastness in peace is stronger than every roar.' }
    }
  }
];

export const RANKS = [
  { min: 1, name: { fr: 'Chercheur', en: 'Seeker' } },
  { min: 3, name: { fr: 'Voyageur', en: 'Traveler' } },
  { min: 5, name: { fr: 'Disciple', en: 'Disciple' } },
  { min: 7, name: { fr: 'Porteur de Lumière', en: 'Light Bearer' } },
  { min: 10, name: { fr: 'Guide', en: 'Guide' } },
  { min: 15, name: { fr: 'Sage', en: 'Sage' } }
];

export const AVATARS = ['🛡️', '🦁', '⚓', '🔥', '🕊️', '👑', '⚔️', '📜'];
