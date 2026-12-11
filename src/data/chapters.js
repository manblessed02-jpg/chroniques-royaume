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
      gems: 55,
      badge: { id: 'veilleur', emoji: '👑', name: { fr: 'Sceau du Veilleur', en: 'Seal of the Watcher' } },
      encouragement: { fr: 'La constance dans la paix est plus forte que tous les rugissements.', en: 'Steadfastness in peace is stronger than every roar.' }
    }
  },
  {
    id: 'mer-rouge',
    emoji: '🌊',
    image: './images/chapitre-2-mer.jpg',
    name: { fr: 'Les Eaux Partagées', en: 'The Parted Waters' },
    desc: { fr: "Un peuple bloqué entre les chars de Pharaon et l'immensité de la mer...", en: "A people trapped between Pharaoh's chariots and the vast sea..." },
    intro: {
      fr: "À la sortie d'Égypte, le peuple semble pris au piège devant la mer Rouge tandis que les chars ennemis approchent. Une colonne de nuée s'interpose, et un bâton se lève vers les flots...",
      en: 'Leaving Egypt, the people seem trapped before the Red Sea as enemy chariots draw near. A pillar of cloud stands between them, and a staff is raised over the waters...'
    },
    questions: [
      {
        text: { fr: 'Qui étend la main et son bâton sur la mer pour ouvrir un passage ?', en: 'Who stretches out his hand and staff over the sea to open a path?' },
        choices: [
          { text: { fr: 'Moïse', en: 'Moses' }, correct: true, feedback: { fr: 'Exact ! Un vent d’orient refoula la mer toute la nuit.', en: 'Correct! An east wind drove the sea back all night.' } },
          { text: { fr: 'Josué', en: 'Joshua' }, correct: false, feedback: { fr: 'Josué mena plus tard la traversée du Jourdain.', en: 'Joshua later led the crossing of the Jordan.' } },
          { text: { fr: 'Gédéon', en: 'Gideon' }, correct: false, feedback: { fr: 'Gédéon fut un juge bien après l’Exode.', en: 'Gideon was a judge long after the Exodus.' } }
        ],
        verse: { fr: "« L'Éternel combattra pour vous ; et vous, gardez le silence. » — Exode 14:14", en: '"The Lord will fight for you; you need only to be still." — Exodus 14:14' }
      },
      {
        text: { fr: 'Comment le peuple traverse-t-il la mer ?', en: 'How do the people cross the sea?' },
        choices: [
          { text: { fr: 'À bord de barques de roseaux', en: 'Aboard reed boats' }, correct: false, feedback: { fr: 'Ils n’avaient aucune flotte.', en: 'They had no fleet.' } },
          { text: { fr: 'À pied sec, entre deux murailles d’eau', en: 'On dry ground, between two walls of water' }, correct: true, feedback: { fr: 'Oui ! Les eaux formaient un mur à droite et à gauche.', en: 'Yes! The waters stood like a wall on their right and left.' } },
          { text: { fr: 'À la nage à marée basse', en: 'Swimming at low tide' }, correct: false, feedback: { fr: 'Non, le fond marin était devenu sec sous leurs pas.', en: 'No, the seabed became dry ground beneath their feet.' } }
        ],
        verse: { fr: "« L'Éternel est ma force et le sujet de mes louanges. » — Exode 15:2", en: '"The Lord is my strength and my defense; he has become my salvation." — Exodus 15:2' }
      }
    ],
    reward: {
      gems: 55,
      badge: { id: 'traversee', emoji: '🌊', name: { fr: 'Sceau de la Traversée', en: 'Seal of the Crossing' } },
      encouragement: { fr: "Quand aucune issue n'apparaît, la route s'ouvre devant celui qui avance.", en: 'When no way appears, the path opens before the one who steps forward.' }
    }
  },
  {
    id: 'murs-jericho',
    emoji: '🎺',
    image: './images/chapitre-1-titans.jpg',
    name: { fr: 'Les Murailles de Jéricho', en: 'The Walls of Jericho' },
    desc: { fr: 'Une forteresse imprenable assiégée par le silence, la marche et les trompettes...', en: 'An impregnable fortress besieged by silence, marching, and trumpets...' },
    intro: {
      fr: "Devant la ville fortifiée de Jéricho, aucune machine de guerre n'est dressée. Le plan donné à Josué paraît insensé aux yeux des stratèges : faire le tour des remparts en silence, six jours durant...",
      en: 'Before the fortified city of Jericho, no siege engines are built. The plan given to Joshua seems foolish to strategists: march around the walls in silence for six days...'
    },
    questions: [
      {
        text: { fr: 'Combien de fois font-ils le tour de la ville le septième jour ?', en: 'How many times do they march around the city on the seventh day?' },
        choices: [
          { text: { fr: 'Une seule fois', en: 'Just once' }, correct: false, feedback: { fr: 'Une fois, c’était durant les six premiers jours.', en: 'Once a day was for the first six days.' } },
          { text: { fr: 'Sept fois', en: 'Seven times' }, correct: true, feedback: { fr: 'Exact ! Au septième tour, les trompettes retentirent.', en: 'Correct! On the seventh lap, the trumpets sounded.' } },
          { text: { fr: 'Douze fois', en: 'Twelve times' }, correct: false, feedback: { fr: 'Non, le septième jour comptait sept tours.', en: 'No, the seventh day had seven laps.' } }
        ],
        verse: { fr: '« Par la foi, les murailles de Jéricho tombèrent. » — Hébreux 11:30', en: '"By faith the walls of Jericho fell." — Hebrews 11:30' }
      },
      {
        text: { fr: 'Quel instrument accompagne la marche autour des remparts ?', en: 'Which instrument accompanies the march around the walls?' },
        choices: [
          { text: { fr: 'Des trompettes en corne de bélier (chofar)', en: "Ram's horn trumpets" }, correct: true, feedback: { fr: 'Oui ! Portées par sept sacrificateurs devant l’Arche.', en: 'Yes! Carried by seven priests before the Ark.' } },
          { text: { fr: 'Des tambours de guerre', en: 'War drums' }, correct: false, feedback: { fr: 'Non, aucune percussion de siège.', en: 'No, no war drums were used.' } },
          { text: { fr: 'Des harpes', en: 'Harps' }, correct: false, feedback: { fr: 'Les harpes servaient au chant, pas à ce signal.', en: 'Harps were for song, not this signal.' } }
        ],
        verse: { fr: '« Ne te laisse pas effrayer, car l’Éternel est avec toi partout où tu iras. » — Josué 1:9', en: '"Do not be discouraged, for the Lord your God will be with you wherever you go." — Joshua 1:9' }
      }
    ],
    reward: {
      gems: 60,
      badge: { id: 'triomphe', emoji: '🎺', name: { fr: 'Sceau du Triomphe', en: 'Seal of Triumph' } },
      encouragement: { fr: "Les plus hauts remparts cèdent devant une persévérance paisible.", en: 'The highest walls yield before peaceful perseverance.' }
    }
  },
  {
    id: 'buisson-ardent',
    emoji: '🌿',
    image: './images/chapitre-3-fournaise.jpg',
    name: { fr: 'Le Buisson Ardent', en: 'The Burning Bush' },
    desc: { fr: 'Une flamme silencieuse dans le désert qui brûle sans jamais consumer...', en: 'A silent flame in the desert burning without ever consuming...' },
    intro: {
      fr: "Exilé depuis quarante ans dans le désert de Madian, un ancien prince d'Égypte garde les troupeaux près du mont Horeb. Soudain, un buisson s'embrase devant lui sans devenir cendre...",
      en: 'Exiled for forty years in the desert of Midian, a former prince of Egypt tends flocks near Mount Horeb. Suddenly, a bush bursts into flame without turning to ash...'
    },
    questions: [
      {
        text: { fr: 'Que demande la voix à Moïse avant qu’il n’approche davantage ?', en: 'What does the voice ask Moses before he draws nearer?' },
        choices: [
          { text: { fr: 'D’ôter ses sandales car le lieu est saint', en: 'To take off his sandals because the ground is holy' }, correct: true, feedback: { fr: 'Exact ! Un signe de respect devant la présence sacrée.', en: 'Correct! A sign of reverence before the holy presence.' } },
          { text: { fr: 'D’allumer un autre feu', en: 'To light another fire' }, correct: false, feedback: { fr: 'Le feu ne venait pas de la main humaine.', en: 'The fire did not come from human hands.' } },
          { text: { fr: 'De repartir sans regarder', en: 'To leave without looking' }, correct: false, feedback: { fr: 'Au contraire, une mission lui fut confiée là.', en: 'On the contrary, he received his mission there.' } }
        ],
        verse: { fr: '« Je suis celui qui suis. » — Exode 3:14', en: '"I AM WHO I AM." — Exodus 3:14' }
      },
      {
        text: { fr: 'Quel objet tenu par Moïse se transforme en signe devant lui ?', en: 'Which object held by Moses turns into a sign before him?' },
        choices: [
          { text: { fr: 'Son manteau', en: 'His cloak' }, correct: false, feedback: { fr: 'Non, c’est ce qu’il tenait en main.', en: 'No, it was what he held in his hand.' } },
          { text: { fr: 'Son bâton de berger', en: "His shepherd's staff" }, correct: true, feedback: { fr: 'Oui ! Jeté à terre, il devint un serpent puis redevint bâton.', en: 'Yes! Cast down, it became a serpent and then a staff again.' } },
          { text: { fr: 'Une coupe d’eau', en: 'A cup of water' }, correct: false, feedback: { fr: 'Non, il s’agissait de son bâton.', en: 'No, it was his staff.' } }
        ],
        verse: { fr: '« Je serai avec toi, et voici le signe que c’est moi qui t’envoie. » — Exode 3:12', en: '"I will be with you. And this will be the sign that it is I who have sent you." — Exodus 3:12' }
      }
    ],
    reward: {
      gems: 60,
      badge: { id: 'appel', emoji: '🌿', name: { fr: "Sceau de l'Appel", en: 'Seal of the Calling' } },
      encouragement: { fr: "Un simple bâton de berger suffit quand l'appel éclaire la route.", en: 'A simple shepherd staff suffices when a calling lights the road.' }
    }
  },
  {
    id: 'arche-alliance',
    emoji: '🕊️',
    image: './images/chapitre-2-mer.jpg',
    name: { fr: "L'Arche et la Colombe", en: 'The Ark and the Dove' },
    desc: { fr: 'Quarante jours de pluie et une promesse dessinée dans les nuées...', en: 'Forty days of rain and a promise drawn across the clouds...' },
    intro: {
      fr: "Pendant des années, un homme bâtit un immense navire loin de toute mer. Puis les écluses du ciel s'ouvrent. Lorsque les eaux commencent enfin à baisser, une fenêtre s'ouvre vers le ciel...",
      en: 'For years, a man builds an immense vessel far from any sea. Then the floodgates of heaven open. When the waters finally begin to recede, a window opens toward the sky...'
    },
    questions: [
      {
        text: { fr: 'Que rapporte la colombe lors de son second envol ?', en: 'What does the dove bring back on its second flight?' },
        choices: [
          { text: { fr: 'Un rameau d’olivier tout frais', en: 'A freshly plucked olive leaf' }, correct: true, feedback: { fr: 'Exact ! Le signe que la vie renaissait sur la terre.', en: 'Correct! The sign that life was returning to the earth.' } },
          { text: { fr: 'Un épi de blé', en: 'An ear of wheat' }, correct: false, feedback: { fr: 'Non, c’était une feuille d’olivier.', en: 'No, it was an olive leaf.' } },
          { text: { fr: 'Un galet blanc', en: 'A white pebble' }, correct: false, feedback: { fr: 'Non, elle tenait un rameau vert dans son bec.', en: 'No, she held a green branch in her beak.' } }
        ],
        verse: { fr: "« J'ai placé mon arc dans la nuée, et il servira de signe d'alliance. » — Genèse 9:13", en: '"I have set my rainbow in the clouds, and it will be the sign of the covenant." — Genesis 9:13' }
      },
      {
        text: { fr: 'Sur quelles montagnes l’arche s’arrête-t-elle ?', en: 'On which mountains does the ark come to rest?' },
        choices: [
          { text: { fr: 'Les montagnes d’Ararat', en: 'The mountains of Ararat' }, correct: true, feedback: { fr: 'Oui ! Au septième mois, l’arche s’y posa.', en: 'Yes! In the seventh month, the ark rested there.' } },
          { text: { fr: 'Le mont Sinaï', en: 'Mount Sinai' }, correct: false, feedback: { fr: 'Le Sinaï est lié à Moïse, bien plus tard.', en: 'Sinai is linked to Moses, much later.' } },
          { text: { fr: 'Le mont des Oliviers', en: 'The Mount of Olives' }, correct: false, feedback: { fr: 'Non, c’était en Ararat.', en: 'No, it was on Ararat.' } }
        ],
        verse: { fr: '« Tant que la terre subsistera, les semailles et la moisson ne cesseront point. » — Genèse 8:22', en: '"As long as the earth endures, seedtime and harvest will never cease." — Genesis 8:22' }
      }
    ],
    reward: {
      gems: 65,
      badge: { id: 'alliance', emoji: '🕊️', name: { fr: "Sceau de l'Alliance", en: 'Seal of the Covenant' } },
      encouragement: { fr: "Après chaque déluge, l'espérance fleurit à nouveau.", en: 'After every flood, hope blossoms anew.' }
    }
  },
  {
    id: 'songe-pharaon',
    emoji: '🌾',
    image: './images/chapitre-4-lions.jpg',
    name: { fr: 'Le Songe du Pharaon', en: "Pharaoh's Dream" },
    desc: { fr: "D'une prison oubliée jusqu'au trône d'Égypte par la sagesse d'un songe...", en: "From a forgotten prison to Egypt's throne through the wisdom of a dream..." },
    intro: {
      fr: "Trahi par ses frères et injustement jeté en prison, un jeune Hébreu semble oublié de tous. Mais une nuit, Pharaon fait deux rêves troublants que nul devin d'Égypte ne sait expliquer...",
      en: "Betrayed by his brothers and unjustly imprisoned, a young Hebrew seems forgotten. Yet one night, Pharaoh has two troubling dreams that none of Egypt's magicians can interpret..."
    },
    questions: [
      {
        text: { fr: 'Que signifiaient les sept vaches grasses suivies de sept vaches maigres ?', en: 'What did the seven fat cows followed by seven lean cows mean?' },
        choices: [
          { text: { fr: 'Sept années d’abondance suivies de sept années de famine', en: 'Seven years of plenty followed by seven years of famine' }, correct: true, feedback: { fr: 'Exact ! Joseph proposa aussitôt un plan de prévoyance.', en: 'Correct! Joseph immediately proposed a plan of provision.' } },
          { text: { fr: 'Sept guerres contre Babylone', en: 'Seven wars against Babylon' }, correct: false, feedback: { fr: 'Il ne s’agissait pas de batailles militaires.', en: 'It was not about military battles.' } },
          { text: { fr: 'Sept rois étrangers', en: 'Seven foreign kings' }, correct: false, feedback: { fr: 'Les sept symbolisaient des années de récoltes.', en: 'The sevens symbolized years of harvest.' } }
        ],
        verse: { fr: '« Vous aviez médité de me faire du mal : Dieu l’a changé en bien. » — Genèse 50:20', en: '"You intended to harm me, but God intended it for good." — Genesis 50:20' }
      },
      {
        text: { fr: 'Quel rôle Pharaon confie-t-il à Joseph après cette interprétation ?', en: 'What role does Pharaoh give Joseph after this interpretation?' },
        choices: [
          { text: { fr: 'Gouverneur de toute l’Égypte, second après le roi', en: 'Governor over all Egypt, second only to the king' }, correct: true, feedback: { fr: 'Oui ! Il reçut l’anneau royal et sauva des nations entières.', en: 'Yes! He received the royal signet ring and saved whole nations.' } },
          { text: { fr: 'Simple scribe du palais', en: 'A simple palace scribe' }, correct: false, feedback: { fr: 'Il reçut bien plus : l’autorité sur tout le pays.', en: 'He received far more: authority over the entire land.' } },
          { text: { fr: 'Capitaine des navires du Nil', en: 'Captain of the Nile ships' }, correct: false, feedback: { fr: 'Non, il fut établi sur toute la maison de Pharaon.', en: 'No, he was placed in charge of all Egypt.' } }
        ],
        verse: { fr: '« Trouverions-nous un homme comme celui-ci, ayant en lui l’esprit de Dieu ? » — Genèse 41:38', en: '"Can we find anyone like this man, one in whom is the spirit of God?" — Genesis 41:38' }
      }
    ],
    reward: {
      gems: 70,
      badge: { id: 'sagesse', emoji: '🌾', name: { fr: 'Sceau de la Sagesse', en: 'Seal of Wisdom' } },
      encouragement: { fr: 'La fidélité dans l’ombre prépare la lumière du lendemain.', en: 'Faithfulness in the shadows prepares tomorrow’s light.' }
    }
  },
  {
    id: 'mont-carmel',
    emoji: '⚡',
    image: './images/chapitre-3-fournaise.jpg',
    name: { fr: 'Le Feu sur le Carmel', en: 'Fire on Mount Carmel' },
    desc: { fr: 'Un seul prophète face à quatre cent cinquante prêtres au sommet de la montagne...', en: 'One prophet facing four hundred and fifty priests atop the mountain...' },
    intro: {
      fr: "Après trois années de sécheresse, tout le peuple est rassemblé sur le mont Carmel. Élie lance un défi clair : le vrai Dieu répondra par le feu. Il fait même verser douze cruches d'eau sur son propre autel...",
      en: 'After three years of drought, the people gather on Mount Carmel. Elijah issues a clear challenge: the true God will answer by fire. He even pours twelve jars of water over his own altar...'
    },
    questions: [
      {
        text: { fr: 'Que fait Élie avant de prier pour que le feu descende ?', en: 'What does Elijah do before praying for fire to fall?' },
        choices: [
          { text: { fr: 'Il rebâtit l’autel avec douze pierres et l’inonde d’eau', en: 'He rebuilds the altar with twelve stones and drenches it with water' }, correct: true, feedback: { fr: 'Exact ! Pour qu’aucun doute ne subsiste sur le prodige.', en: 'Correct! So no doubt remains about the miracle.' } },
          { text: { fr: 'Il allume une torche discrète', en: 'He lights a hidden torch' }, correct: false, feedback: { fr: 'Aucune étincelle humaine n’était permise.', en: 'No human spark was permitted.' } },
          { text: { fr: 'Il attend la tombée de la foudre naturelle', en: 'He waits for natural lightning' }, correct: false, feedback: { fr: 'Le ciel était sec depuis trois ans !', en: 'The sky had been dry for three years!' } }
        ],
        verse: { fr: '« Jusqu’à quand clocherez-vous des deux côtés ? » — 1 Rois 18:21', en: '"How long will you waver between two opinions?" — 1 Kings 18:21' }
      },
      {
        text: { fr: 'Que se passe-t-il aussitôt après l’épreuve du feu ?', en: 'What happens shortly after the trial of fire?' },
        choices: [
          { text: { fr: 'Une grande pluie met fin à la sécheresse', en: 'A heavy rain ends the drought' }, correct: true, feedback: { fr: 'Oui ! Annoncée par un petit nuage grand comme la paume d’une main.', en: 'Yes! Heralded by a cloud as small as a man’s hand.' } },
          { text: { fr: 'Un tremblement de terre détruit la montagne', en: 'An earthquake destroys the mountain' }, correct: false, feedback: { fr: 'Non, c’est la pluie attendue qui tomba.', en: 'No, the long-awaited rain fell.' } },
          { text: { fr: 'La mer déborde sur la plaine', en: 'The sea floods the plain' }, correct: false, feedback: { fr: 'Non, une pluie abondante rafraîchit la terre.', en: 'No, abundant rain refreshed the land.' } }
        ],
        verse: { fr: '« La prière fervente du juste a une grande efficace. » — Jacques 5:16', en: '"The prayer of a righteous person is powerful and effective." — James 5:16' }
      }
    ],
    reward: {
      gems: 75,
      badge: { id: 'zele', emoji: '⚡', name: { fr: 'Sceau du Zèle', en: 'Seal of Zeal' } },
      encouragement: { fr: 'La conviction sincère rallume le ciel au cœur de la sécheresse.', en: 'Sincere conviction rekindles the sky in the midst of drought.' }
    }
  },
  {
    id: 'marche-eaux',
    emoji: '🌟',
    image: './images/chapitre-2-mer.jpg',
    name: { fr: 'Marcher sur les Eaux', en: 'Walking on the Water' },
    desc: { fr: 'À la quatrième veille de la nuit, une silhouette avance sur les vagues agitées...', en: 'In the fourth watch of the night, a figure walks across the churning waves...' },
    intro: {
      fr: "Au milieu du lac de Galilée, les disciples rament contre un vent contraire. Soudain, à travers les embruns nocturnes, ils aperçoivent Jésus marchant sur la mer. Pierre ose alors demander : « Ordonne que j'aille vers toi sur les eaux »...",
      en: 'In the middle of the Sea of Galilee, the disciples row against a fierce headwind. Suddenly, through the night spray, they see Jesus walking on the sea. Peter dares to ask: "Command me to come to you on the water"...'
    },
    questions: [
      {
        text: { fr: 'Pourquoi Pierre commence-t-il à enfoncer après avoir marché sur l’eau ?', en: 'Why does Peter begin to sink after walking on the water?' },
        choices: [
          { text: { fr: 'Il détourne les yeux et prend peur devant la violence du vent', en: 'He looks away and fears the strength of the wind' }, correct: true, feedback: { fr: 'Exact ! Tant qu’il fixait Jésus, les vagues le portaient.', en: 'Correct! As long as he fixed his eyes on Jesus, the waves held him.' } },
          { text: { fr: 'La barque le heurte', en: 'The boat hits him' }, correct: false, feedback: { fr: 'Il s’était éloigné de la barque.', en: 'He had stepped away from the boat.' } },
          { text: { fr: 'Il essaie de plonger', en: 'He tries to dive' }, correct: false, feedback: { fr: 'Non, c’est le doute face au vent qui le fit fléchir.', en: 'No, doubt in the face of the wind caused him to sink.' } }
        ],
        verse: { fr: '« Rassurez-vous, c’est moi ; n’ayez pas peur ! » — Matthieu 14:27', en: '"Take courage! It is I. Don’t be afraid." — Matthew 14:27' }
      },
      {
        text: { fr: 'Que fait Jésus dès que Pierre crie au secours ?', en: 'What does Jesus do the moment Peter cries out?' },
        choices: [
          { text: { fr: 'Il étend aussitôt la main et le saisit', en: 'He immediately reaches out his hand and catches him' }, correct: true, feedback: { fr: 'Oui ! Et dès qu’ils montèrent dans la barque, le vent cessa.', en: 'Yes! And as soon as they climbed into the boat, the wind died down.' } },
          { text: { fr: 'Il lui lance une corde depuis la rive', en: 'He throws a rope from the shore' }, correct: false, feedback: { fr: 'Jésus était juste à côté de lui sur les flots.', en: 'Jesus was right beside him on the waves.' } },
          { text: { fr: 'Il attend que les autres rameurs reviennent', en: 'He waits for the other rowers to turn back' }, correct: false, feedback: { fr: 'Il intervint à l’instant même.', en: 'He intervened that very instant.' } }
        ],
        verse: { fr: '« Homme de peu de foi, pourquoi as-tu douté ? » — Matthieu 14:31', en: '"You of little faith, why did you doubt?" — Matthew 14:31' }
      }
    ],
    reward: {
      gems: 80,
      badge: { id: 'confiance', emoji: '🌟', name: { fr: 'Sceau de la Confiance', en: 'Seal of Trust' } },
      encouragement: { fr: 'Un seul pas hors de la barque vaut mieux que mille craintes sur le pont.', en: 'One step out of the boat outweighs a thousand fears on deck.' }
    }
  },
  {
    id: 'porte-damas',
    emoji: '✨',
    image: './images/chapitre-4-lions.jpg',
    name: { fr: 'La Lumière de Damas', en: 'The Light of Damascus' },
    desc: { fr: "Une clarté plus vive que le soleil renverse un persécuteur et change l'histoire...", en: 'A brightness stronger than the sun stops a persecutor and changes history...' },
    intro: {
      fr: "Sur la route poussiéreuse de Damas, Saul avance plein de certitudes et d'ardeur contre les disciples. En plein midi, une lumière venue du ciel l'enveloppe soudain et le fait tomber à terre...",
      en: 'On the dusty road to Damascus, Saul marches with fierce certainty against the disciples. At midday, a light from heaven suddenly flashes around him and brings him to the ground...'
    },
    questions: [
      {
        text: { fr: 'Quel nom portera Saul après sa transformation ?', en: 'What name will Saul later carry after his transformation?' },
        choices: [
          { text: { fr: 'Paul', en: 'Paul' }, correct: true, feedback: { fr: 'Exact ! L’apôtre qui porta l’Évangile jusqu’aux confins du monde antique.', en: 'Correct! The apostle who carried the Gospel across the ancient world.' } },
          { text: { fr: 'Barnabas', en: 'Barnabas' }, correct: false, feedback: { fr: 'Barnabas fut son fidèle compagnon de voyage.', en: 'Barnabas was his faithful traveling companion.' } },
          { text: { fr: 'Timothée', en: 'Timothy' }, correct: false, feedback: { fr: 'Timothée fut son jeune disciple.', en: 'Timothy was his young disciple.' } }
        ],
        verse: { fr: '« Ma grâce te suffit, car ma puissance s’accomplit dans la faiblesse. » — 2 Corinthiens 12:9', en: '"My grace is sufficient for you, for my power is made perfect in weakness." — 2 Corinthians 12:9' }
      },
      {
        text: { fr: 'Combien de jours reste-t-il sans voir avant la visite d’Ananias ?', en: 'How many days does he remain without sight before Ananias visits him?' },
        choices: [
          { text: { fr: 'Trois jours', en: 'Three days' }, correct: true, feedback: { fr: 'Oui ! Puis comme des écailles tombèrent de ses yeux.', en: 'Yes! Then something like scales fell from his eyes.' } },
          { text: { fr: 'Un mois entier', en: 'A full month' }, correct: false, feedback: { fr: 'L’attente fut bien plus courte : trois jours.', en: 'The wait was much shorter: three days.' } },
          { text: { fr: 'Une heure', en: 'One hour' }, correct: false, feedback: { fr: 'Non, il jeûna trois jours à Damas.', en: 'No, he fasted three days in Damascus.' } }
        ],
        verse: { fr: '« J’ai combattu le bon combat, j’ai achevé la course, j’ai gardé la foi. » — 2 Timothée 4:7', en: '"I have fought the good fight, I have finished the race, I have kept the faith." — 2 Timothy 4:7' }
      }
    ],
    reward: {
      gems: 100,
      badge: { id: 'grace', emoji: '✨', name: { fr: 'Sceau de la Grâce', en: 'Seal of Grace' } },
      encouragement: { fr: 'Tu as achevé les douze Chroniques du Royaume — que ta lumière brille !', en: 'You have completed all twelve Chronicles of the Kingdom — let your light shine!' }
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
