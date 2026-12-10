const CHAPTERS_NATIVE = [
  {
    id: 'choc-titans', emoji: '🗡️', scene: '⚔️',
    name: { fr: 'Le Choc des Titans', en: 'The Clash of Titans' },
    desc: { fr: 'Un colosse défie une armée entière...', en: 'A colossus defies an entire army...' },
    intro: {
      fr: "Une armée entière est paralysée par la peur. Un colosse de 3 mètres, couvert de bronze, défie les soldats depuis 40 jours. Personne n'ose l'affronter. C'est alors qu'un simple berger arrive au camp, envoyé par son père pour apporter du pain à ses frères...",
      en: "An entire army is paralyzed by fear. A 3-meter colossus, covered in bronze, has been defying the soldiers for 40 days. No one dares to face him. Then a simple shepherd arrives at the camp, sent by his father to bring bread to his brothers..."
    },
    questions: [
      {
        text: { fr: "Quel est le nom du géant qui défie l'armée d'Israël ?", en: "What is the name of the giant who defies the army of Israel?" },
        choices: [
          { text: { fr: "Goliath", en: "Goliath" }, correct: true, feedback: { fr: "✨ Exact. Goliath, le géant philistin, mesurait environ 3 mètres (6 coudées et un empan).", en: "✨ Correct. Goliath, the Philistine giant, was about 3 meters tall." } },
          { text: { fr: "Samson", en: "Samson" }, correct: false, feedback: { fr: "Non, Samson était un juge d'Israël connu pour sa force, pas le géant philistin.", en: "No, Samson was a judge of Israel known for his strength, not the Philistine giant." } },
          { text: { fr: "Héraclès", en: "Hercules" }, correct: false, feedback: { fr: "Non, c'est un personnage de la mythologie grecque !", en: "No, that's a character from Greek mythology!" } }
        ],
        verse: { fr: "Sois fort et courageux. Ne crains rien, car l'Éternel ton Dieu est avec toi.", en: "Be strong and courageous. Do not be afraid, for the Lord your God is with you." }
      },
      {
        text: { fr: "Le jeune berger refuse l'armure du roi. Quelle arme utilise-t-il pour vaincre le géant ?", en: "The young shepherd refuses the king's armor. What weapon does he use to defeat the giant?" },
        choices: [
          { text: { fr: "Une épée et un bouclier", en: "A sword and a shield" }, correct: false, feedback: { fr: "Non, justement, il a refusé les armes lourdes.", en: "No, precisely, he refused heavy weapons." } },
          { text: { fr: "Une fronde et 5 pierres", en: "A sling and 5 stones" }, correct: true, feedback: { fr: "✨ Oui ! Une fronde et 5 pierres lisses tirées du torrent. Il a dit : « La bataille appartient à l'Éternel ».", en: "✨ Yes! A sling and 5 smooth stones from the stream. He said: 'The battle belongs to the Lord'." } },
          { text: { fr: "Un arc et des flèches", en: "A bow and arrows" }, correct: false, feedback: { fr: "Non, l'arc n'est pas mentionné dans ce passage.", en: "No, the bow is not mentioned in this passage." } }
        ],
        verse: { fr: "Ce n'est ni par la force ni par la puissance, mais par mon Esprit.", en: "Not by might nor by power, but by my Spirit." }
      },
      {
        text: { fr: "Avant de combattre Goliath, le jeune berger a raconté qu'il avait déjà tué deux animaux pour protéger son troupeau. Quels étaient-ils ?", en: "Before fighting Goliath, the young shepherd told how he had already killed two animals to protect his flock. What were they?" },
        choices: [
          { text: { fr: "Un loup et un ours", en: "A wolf and a bear" }, correct: false, feedback: { fr: "Presque ! Ce n'est pas un loup...", en: "Almost! It's not a wolf..." } },
          { text: { fr: "Un lion et un ours", en: "A lion and a bear" }, correct: true, feedback: { fr: "✨ Bravo ! Dans 1 Samuel 17:34-36, David dit : « Lorsqu'un lion ou un ours venait... je le saisissais par la gueule ».", en: "✨ Bravo! In 1 Samuel 17:34-36, David says: 'When a lion or a bear came... I seized it by the jaw'." } },
          { text: { fr: "Un serpent et un aigle", en: "A snake and an eagle" }, correct: false, feedback: { fr: "Non, ce ne sont pas les animaux mentionnés.", en: "No, those are not the animals mentioned." } }
        ],
        verse: { fr: "L'Éternel te gardera de tout mal.", en: "The Lord will keep you from all harm." }
      }
    ],
    reward: { gems: 30, badge: { id: 'courageux', emoji: '🦁', name: { fr: 'Sceau du Courage', en: 'Seal of Courage' } }, encouragement: { fr: "Tu as affronté ce qui semblait impossible. Ce courage t'habitera toujours.", en: "You faced what seemed impossible. This courage will always live in you." } }
  },
  {
    id: 'silence-mer', emoji: '🌊', scene: '⛵',
    name: { fr: 'Le Silence au Milieu de la Mer', en: 'Silence in the Middle of the Sea' },
    desc: { fr: 'Un homme fuit, une tempête éclate...', en: 'A man flees, a storm breaks...' },
    intro: {
      fr: "Un homme fuit. Il a désobéi à un appel divin et a pris un navire dans la direction opposée. Soudain, une tempête d'une violence inouïe s'abat sur le bateau. Les marins paniquent, les voiles se déchirent. Tout espoir semble perdu...",
      en: "A man is fleeing. He has disobeyed a divine call and taken a ship in the opposite direction. Suddenly, a storm of incredible violence hits the boat. The sailors panic, the sails tear. All hope seems lost..."
    },
    questions: [
      {
        text: { fr: "Quel est le nom du prophète qui a fui sur un bateau pour ne pas aller à Ninive ?", en: "What is the name of the prophet who fled on a boat to avoid going to Nineveh?" },
        choices: [
          { text: { fr: "Jonas", en: "Jonah" }, correct: true, feedback: { fr: "✨ Oui, Jonas est le prophète qui a voulu fuir la mission que Dieu lui avait donnée.", en: "✨ Yes, Jonah is the prophet who wanted to flee the mission God had given him." } },
          { text: { fr: "Élie", en: "Elijah" }, correct: false, feedback: { fr: "Non, Élie a fui dans le désert, mais pas sur un bateau.", en: "No, Elijah fled into the desert, but not on a boat." } },
          { text: { fr: "Élisée", en: "Elisha" }, correct: false, feedback: { fr: "Non, Élisée est le successeur d'Élie.", en: "No, Elisha is Elijah's successor." } }
        ],
        verse: { fr: "Dans ma détresse, j'ai cherché l'Éternel, et il m'a répondu.", en: "In my distress I sought the Lord, and he answered me." }
      },
      {
        text: { fr: "Après avoir été jeté à la mer, un grand poisson avale le prophète. Combien de temps reste-t-il dans son ventre ?", en: "After being thrown into the sea, a great fish swallows the prophet. How long does he stay in its belly?" },
        choices: [
          { text: { fr: "Une nuit et un jour", en: "One night and one day" }, correct: false, feedback: { fr: "Non, c'était plus long.", en: "No, it was longer." } },
          { text: { fr: "Trois jours et trois nuits", en: "Three days and three nights" }, correct: true, feedback: { fr: "✨ Exact ! Dans Jonas 1:17, il est écrit : « Jonas fut dans le ventre du poisson trois jours et trois nuits ».", en: "✨ Exact! In Jonah 1:17 it is written: 'Jonah was in the belly of the fish three days and three nights'." } },
          { text: { fr: "Quarante jours", en: "Forty days" }, correct: false, feedback: { fr: "Non, c'est le temps qu'il a donné à Ninive pour se repentir.", en: "No, that's the time he gave Nineveh to repent." } }
        ],
        verse: { fr: "Prenez courage ! Aucun de vous ne perdra la vie.", en: "Take courage! None of you will lose your life." }
      },
      {
        text: { fr: "Le prophète finit par obéir et va à Ninive. Le roi de la ville prend une décision radicale pour éviter la destruction. Que fait-il ?", en: "The prophet finally obeys and goes to Nineveh. The king of the city takes a radical decision to avoid destruction. What does he do?" },
        choices: [
          { text: { fr: "Il déclare la guerre à Israël", en: "He declares war on Israel" }, correct: false, feedback: { fr: "Non, ce n'est pas ce qui s'est passé.", en: "No, that's not what happened." } },
          { text: { fr: "Il ordonne un jeûne total, même pour les animaux", en: "He orders a total fast, even for the animals" }, correct: true, feedback: { fr: "✨ Bravo ! Dans Jonas 3:7-8, le roi décrète : « Que ni les hommes ni les animaux ne goûtent quoi que ce soit... »", en: "✨ Bravo! In Jonah 3:7-8, the king decrees: 'Let neither man nor beast taste anything...'" } },
          { text: { fr: "Il offre un sacrifice à Dieu", en: "He offers a sacrifice to God" }, correct: false, feedback: { fr: "Presque, mais le texte parle d'abord d'un jeûne total, y compris des bêtes.", en: "Almost, but the text first speaks of a total fast, including beasts." } }
        ],
        verse: { fr: "Les gens de Ninive crurent en Dieu, et Dieu se repentit du mal qu'il avait résolu de leur faire.", en: "The people of Nineveh believed God, and God relented from the disaster he had planned." }
      }
    ],
    reward: { gems: 35, badge: { id: 'tempete', emoji: '⚓', name: { fr: "Sceau de l'Ancre", en: 'Seal of the Anchor' } }, encouragement: { fr: "Même quand tout semble perdu, garde espoir. La tempête finit toujours par passer.", en: "Even when all seems lost, hold on to hope. The storm always passes." } }
  },
  {
    id: 'fournaise', emoji: '🔥', scene: '🔥',
    name: { fr: 'Les Marcheurs du Feu', en: 'The Walkers of Fire' },
    desc: { fr: 'Trois hommes refusent de s\'incliner...', en: 'Three men refuse to bow...' },
    intro: {
      fr: "Le roi a ordonné à tous de s'incliner devant une statue d'or. Trois hommes refusent. La sentence est terrible : la fournaise ardente. Le roi est furieux, il fait chauffer la fournaise sept fois plus que d'habitude...",
      en: "The king ordered everyone to bow before a golden statue. Three men refuse. The sentence is terrible: the blazing furnace. The king is furious; he orders the furnace to be heated seven times hotter than usual..."
    },
    questions: [
      {
        text: { fr: "Quel roi a fait construire une statue d'or et a ordonné à tout le monde de l'adorer ?", en: "Which king built a golden statue and ordered everyone to worship it?" },
        choices: [
          { text: { fr: "Nabuchodonosor", en: "Nebuchadnezzar" }, correct: true, feedback: { fr: "✨ Exact ! Le roi de Babylone. Dans Daniel 3, il fait construire une statue de 27 mètres de haut.", en: "✨ Exact! The king of Babylon. In Daniel 3, he builds a statue 27 meters high." } },
          { text: { fr: "Darius", en: "Darius" }, correct: false, feedback: { fr: "Non, c'est le roi de la fosse aux lions, plus tard.", en: "No, that's the king of the lions' den, later." } },
          { text: { fr: "Pharaon", en: "Pharaoh" }, correct: false, feedback: { fr: "Non, Pharaon est le roi d'Égypte au temps de Moïse.", en: "No, Pharaoh is the king of Egypt in Moses' time." } }
        ],
        verse: { fr: "Sois fidèle jusqu'à la mort, et je te donnerai la couronne de vie.", en: "Be faithful until death, and I will give you the crown of life." }
      },
      {
        text: { fr: "Les trois hommes refusent de s'incliner. Le roi les fait jeter dans le feu. Que voit-il en regardant dans la fournaise ?", en: "The three men refuse to bow. The king has them thrown into the fire. What does he see when he looks into the furnace?" },
        choices: [
          { text: { fr: "Les trois hommes en train de brûler", en: "The three men burning" }, correct: false, feedback: { fr: "Non, ce n'est pas ce qu'il voit !", en: "No, that's not what he sees!" } },
          { text: { fr: "Quatre hommes qui marchent dans le feu", en: "Four men walking in the fire" }, correct: true, feedback: { fr: "✨ Bravo ! Daniel 3:25 : « Mais voici, je vois quatre hommes sans liens, qui marchent au milieu du feu, et ils n'ont aucun mal ; et le quatrième a l'aspect d'un fils des dieux ».", en: "✨ Bravo! Daniel 3:25: 'But I see four men loose, walking in the midst of the fire, and they are not hurt; and the appearance of the fourth is like a son of the gods'." } },
          { text: { fr: "Un torrent d'eau qui éteint le feu", en: "A torrent of water that extinguishes the fire" }, correct: false, feedback: { fr: "Non, le texte ne parle pas d'eau.", en: "No, the text does not mention water." } }
        ],
        verse: { fr: "Mais voici, je vois quatre hommes qui marchent au milieu du feu, et ils n'ont aucun mal.", en: "But look, I see four men walking in the midst of the fire, and they are unharmed." }
      },
      {
        text: { fr: "Quels sont les noms des trois amis hébreux (compagnons de Daniel) qui ont survécu à la fournaise ?", en: "What are the names of the three Hebrew friends (companions of Daniel) who survived the furnace?" },
        choices: [
          { text: { fr: "Pierre, Jacques et Jean", en: "Peter, James and John" }, correct: false, feedback: { fr: "Non, ce sont les apôtres de Jésus, bien plus tard !", en: "No, those are Jesus' apostles, much later!" } },
          { text: { fr: "Schadrac, Méschac et Abed-Nego", en: "Shadrach, Meshach and Abednego" }, correct: true, feedback: { fr: "✨ Exact ! Leurs noms babyloniens. Leurs noms hébreux étaient Hanania, Mischaël et Azaria.", en: "✨ Exact! Their Babylonian names. Their Hebrew names were Hananiah, Mishael and Azariah." } },
          { text: { fr: "Gédéon, Éliab et Abinadab", en: "Gideon, Eliab and Abinadab" }, correct: false, feedback: { fr: "Non, ce sont des noms d'autres personnages de la Bible.", en: "No, those are names of other Bible characters." } }
        ],
        verse: { fr: "Aucune blessure ne fut trouvée sur eux, parce qu'ils avaient eu confiance en leur Dieu.", en: "No wound was found on them, because they had trusted in their God." }
      }
    ],
    reward: { gems: 40, badge: { id: 'fidele', emoji: '💎', name: { fr: 'Sceau du Fidèle', en: 'Seal of the Faithful' } }, encouragement: { fr: "Reste fidèle à ce qui compte. Même dans le feu, une présence marche avec toi.", en: "Stay faithful to what matters. Even in the fire, a presence walks with you." } }
  },
  {
    id: 'fils-prodigue', emoji: '🏃', scene: '🌅',
    name: { fr: 'Le Chemin du Retour', en: 'The Road Back' },
    desc: { fr: 'Un fils parti, un père qui attend...', en: 'A son gone, a father waiting...' },
    intro: {
      fr: "Un jeune homme a demandé sa part d'héritage et a quitté la maison familiale. Il a tout dépensé en fêtes et en mauvais choix. Aujourd'hui, il travaille dans des conditions misérables et n'a plus rien à manger. Il repense à la maison de son père...",
      en: "A young man asked for his inheritance and left the family home. He spent it all on parties and bad choices. Today, he works in miserable conditions and has nothing left to eat. He thinks back to his father's house..."
    },
    questions: [
      {
        text: { fr: "Dans la parabole de Jésus, que décide de faire le fils prodigue après avoir tout perdu ?", en: "In Jesus' parable, what does the prodigal son decide to do after losing everything?" },
        choices: [
          { text: { fr: "Il décide de retourner chez son père pour demander pardon", en: "He decides to return to his father to ask for forgiveness" }, correct: true, feedback: { fr: "✨ Exact ! Il se dit : « Je me lèverai, j'irai vers mon père, et je lui dirai : Mon père, j'ai péché contre le ciel et contre toi ».", en: "✨ Exact! He says: 'I will arise and go to my father, and I will say to him: Father, I have sinned against heaven and before you'." } },
          { text: { fr: "Il décide de devenir riche par tous les moyens", en: "He decides to become rich by any means" }, correct: false, feedback: { fr: "Non, ce n'est pas ce qu'il fait.", en: "No, that's not what he does." } },
          { text: { fr: "Il décide de rester là où il est et de travailler dur", en: "He decides to stay where he is and work hard" }, correct: false, feedback: { fr: "Non, il reprend le chemin de la maison.", en: "No, he heads back home." } }
        ],
        verse: { fr: "Reviens, et je ne te regarderai plus avec colère.", en: "Return, and I will no longer look at you in anger." }
      },
      {
        text: { fr: "Quand le père voit son fils revenir de loin, que fait-il ?", en: "When the father sees his son returning from afar, what does he do?" },
        choices: [
          { text: { fr: "Il lui tourne le dos et l'ignore", en: "He turns his back on him and ignores him" }, correct: false, feedback: { fr: "Non, au contraire !", en: "No, quite the opposite!" } },
          { text: { fr: "Il court vers lui, le serre dans ses bras et l'embrasse", en: "He runs to him, hugs him and kisses him" }, correct: true, feedback: { fr: "✨ Bravo ! Luc 15:20 : « Comme il était encore loin, son père le vit et fut ému de compassion ; il courut se jeter à son cou et le baisa ».", en: "✨ Bravo! Luke 15:20: 'While he was still far off, his father saw him and was moved with compassion; he ran and embraced him and kissed him'." } },
          { text: { fr: "Il l'attend assis sur le perron, en silence", en: "He waits for him sitting on the steps, in silence" }, correct: false, feedback: { fr: "Non, le père a couru vers lui !", en: "No, the father ran to him!" } }
        ],
        verse: { fr: "Mon fils était mort, et il est revenu à la vie ; il était perdu, et il est retrouvé.", en: "My son was dead and is alive again; he was lost and is found." }
      },
      {
        text: { fr: "Le fils aîné, resté à la maison, voit la fête organisée pour le retour de son frère. Comment réagit-il ?", en: "The older son, who stayed home, sees the party organized for his brother's return. How does he react?" },
        choices: [
          { text: { fr: "Il est heureux et se joint à la fête avec joie", en: "He is happy and joins the celebration with joy" }, correct: false, feedback: { fr: "Non, il est jaloux et en colère.", en: "No, he is jealous and angry." } },
          { text: { fr: "Il est jaloux et refuse d'entrer dans la maison", en: "He is jealous and refuses to enter the house" }, correct: true, feedback: { fr: "✨ Exact. Le fils aîné représente ceux qui pensent mériter l'amour du père par leurs efforts, au lieu de l'accueillir comme un don.", en: "✨ Exact. The older son represents those who think they deserve the father's love through their efforts instead of welcoming it as a gift." } },
          { text: { fr: "Il propose de tuer son frère pour l'honneur de la famille", en: "He proposes to kill his brother for the family's honor" }, correct: false, feedback: { fr: "Non, ce n'est pas ce que dit la parabole.", en: "No, that's not what the parable says." } }
        ],
        verse: { fr: "Il était juste de nous réjouir, car ton frère était mort et il est revenu à la vie.", en: "It was right to celebrate, for your brother was dead and is alive again." }
      }
    ],
    reward: { gems: 50, badge: { id: 'retour', emoji: '🕊️', name: { fr: "Sceau de l'Enfant Retrouvé", en: 'Seal of the Found Child' } }, encouragement: { fr: "Il n'est jamais trop tard pour rentrer. Quelqu'un t'attend toujours.", en: "It is never too late to come home. Someone is always waiting for you." } }
  },
  {
    id: 'passage-mer', emoji: '🌊', scene: '🌊',
    name: { fr: "Le Chemin dans l'Eau", en: 'The Path in the Water' },
    desc: { fr: "Une armée derrière, la mer devant...", en: 'An army behind, the sea ahead...' },
    intro: {
      fr: "Un peuple entier est coincé. D'un côté, une armée puissante avec des centaines de chars approche. De l'autre, la mer. Impossible de fuir. La panique gagne tout le monde. L'armée est prête à attaquer...",
      en: "An entire people is trapped. On one side, a powerful army with hundreds of chariots approaches. On the other, the sea. Escape is impossible. Panic spreads everywhere. The army is ready to attack..."
    },
    questions: [
      {
        text: { fr: "Quel est le nom du prophète qui a guidé le peuple d'Israël hors d'Égypte et a traversé la mer ?", en: "What is the name of the prophet who led the people of Israel out of Egypt and crossed the sea?" },
        choices: [
          { text: { fr: "Moïse", en: "Moses" }, correct: true, feedback: { fr: "✨ Exact ! Moïse est celui que Dieu a choisi pour libérer son peuple.", en: "✨ Exact! Moses is the one God chose to free his people." } },
          { text: { fr: "Abraham", en: "Abraham" }, correct: false, feedback: { fr: "Non, Abraham a vécu bien avant Moïse.", en: "No, Abraham lived long before Moses." } },
          { text: { fr: "Josué", en: "Joshua" }, correct: false, feedback: { fr: "Non, Josué est le successeur de Moïse, c'est lui qui a fait traverser le Jourdain, pas la mer Rouge.", en: "No, Joshua is Moses' successor; he crossed the Jordan, not the Red Sea." } }
        ],
        verse: { fr: "L'Éternel combattra pour vous ; vous, vous n'aurez qu'à rester calmes.", en: "The Lord will fight for you; you need only to be still." }
      },
      {
        text: { fr: "Que fait Moïse pour permettre au peuple de traverser la mer Rouge ?", en: "What does Moses do to allow the people to cross the Red Sea?" },
        choices: [
          { text: { fr: "Il jette des pierres dans la mer", en: "He throws stones into the sea" }, correct: false, feedback: { fr: "Non, ce n'est pas ce que fait Moïse.", en: "No, that's not what Moses does." } },
          { text: { fr: "Il étend son bâton sur la mer, et les eaux se séparent", en: "He stretches out his staff over the sea, and the waters divide" }, correct: true, feedback: { fr: "✨ Bravo ! Exode 14:21 : « Moïse étendit sa main sur la mer ; et l'Éternel refoula la mer par un vent impétueux pendant toute la nuit, ce qui changea la mer en un lieu sec ».", en: "✨ Bravo! Exodus 14:21: 'Moses stretched out his hand over the sea, and the Lord drove the sea back by a strong east wind all night and made the sea dry land'." } },
          { text: { fr: "Il prie pendant trois jours sans bouger", en: "He prays for three days without moving" }, correct: false, feedback: { fr: "Non, il agit !", en: "No, he acts!" } }
        ],
        verse: { fr: "Ne craignez rien, restez en place, et vous verrez la délivrance.", en: "Do not be afraid. Stand firm, and you will see deliverance." }
      },
      {
        text: { fr: "Après avoir traversé la mer, quelle est la réaction du peuple de l'autre côté ?", en: "After crossing the sea, what is the people's reaction on the other side?" },
        choices: [
          { text: { fr: "Ils pleurent de peur", en: "They cry in fear" }, correct: false, feedback: { fr: "Non, ce n'est pas ce qu'ils font.", en: "No, that's not what they do." } },
          { text: { fr: "Ils chantent et dansent pour remercier Dieu", en: "They sing and dance to thank God" }, correct: true, feedback: { fr: "✨ Exact ! C'est le Cantique de Moïse (Exode 15). La prophétesse Miriam, sa sœur, a même pris un tambourin et dansé avec toutes les femmes.", en: "✨ Exact! It is the Song of Moses (Exodus 15). The prophetess Miriam, his sister, even took a tambourine and danced with all the women." } },
          { text: { fr: "Ils retournent en Égypte pour chercher de la nourriture", en: "They return to Egypt to find food" }, correct: false, feedback: { fr: "Non, ils ont continué leur chemin après la traversée.", en: "No, they continued their journey after crossing." } }
        ],
        verse: { fr: "L'Éternel régnera à jamais et pour toujours.", en: "The Lord will reign forever and ever." }
      }
    ],
    reward: { gems: 45, badge: { id: 'passage', emoji: '🌊', name: { fr: 'Sceau du Passage', en: 'Seal of Passage' } }, encouragement: { fr: "Les mers ne s'ouvrent pas devant les spectateurs, mais devant ceux qui marchent.", en: "Seas do not open before spectators, but before those who walk." } }
  },
  {
    id: 'buisson', emoji: '🌿', scene: '🔥',
    name: { fr: 'Le Buisson Ardant', en: 'The Burning Bush' },
    desc: { fr: 'Un feu qui ne brûle pas, une voix qui appelle...', en: 'A fire that does not burn, a voice that calls...' },
    intro: {
      fr: "Un homme garde les troupeaux dans la montagne. Soudain, il voit une chose étrange : un buisson est en feu, mais les flammes ne le consument pas. Intrigué, il s'approche. Une voix forte l'appelle par son nom...",
      en: "A man is tending flocks in the mountains. Suddenly he sees a strange thing: a bush is on fire, but the flames do not consume it. Intrigued, he approaches. A loud voice calls him by name..."
    },
    questions: [
      {
        text: { fr: "Quel est le nom de l'homme qui voit le buisson ardent dans le désert ?", en: "What is the name of the man who sees the burning bush in the desert?" },
        choices: [
          { text: { fr: "Moïse", en: "Moses" }, correct: true, feedback: { fr: "✨ Oui ! Dieu l'a appelé pour libérer le peuple d'Israël d'Égypte.", en: "✨ Yes! God called him to free the people of Israel from Egypt." } },
          { text: { fr: "Abraham", en: "Abraham" }, correct: false, feedback: { fr: "Non, Abraham est un ancêtre beaucoup plus ancien.", en: "No, Abraham is a much older ancestor." } },
          { text: { fr: "Jacob", en: "Jacob" }, correct: false, feedback: { fr: "Non, Jacob est le père des 12 tribus.", en: "No, Jacob is the father of the 12 tribes." } }
        ],
        verse: { fr: "Moïse, Moïse ! — Me voici.", en: "Moses, Moses! — Here I am." }
      },
      {
        text: { fr: "Dieu lui dit qu'il doit retourner en Égypte pour libérer son peuple. Mais l'homme a peur, car il n'est pas un bon orateur. Que fait Dieu pour l'aider ?", en: "God tells him he must return to Egypt to free his people. But the man is afraid, for he is not a good speaker. What does God do to help him?" },
        choices: [
          { text: { fr: "Il le transforme en guerrier", en: "He transforms him into a warrior" }, correct: false, feedback: { fr: "Non, Dieu n'a pas fait de lui un guerrier.", en: "No, God did not make him a warrior." } },
          { text: { fr: "Il lui donne son frère Aaron pour parler à sa place", en: "He gives him his brother Aaron to speak for him" }, correct: true, feedback: { fr: "✨ Exact ! Aaron était son porte-parole, et Moïse était le guide.", en: "✨ Exact! Aaron was his spokesperson, and Moses was the guide." } },
          { text: { fr: "Il lui donne une armée d'anges", en: "He gives him an army of angels" }, correct: false, feedback: { fr: "Non, Dieu n'envoie pas d'armée visible.", en: "No, God does not send a visible army." } }
        ],
        verse: { fr: "Je serai avec toi.", en: "I will be with you." }
      },
      {
        text: { fr: "Pour prouver que Dieu l'a envoyé, l'homme reçoit un pouvoir étonnant. Que peut faire son bâton ?", en: "To prove God sent him, the man receives an amazing power. What can his staff do?" },
        choices: [
          { text: { fr: "Il peut voler dans les airs", en: "It can fly in the air" }, correct: false, feedback: { fr: "Non, ce n'était pas ça.", en: "No, that wasn't it." } },
          { text: { fr: "Il se transforme en serpent", en: "It turns into a snake" }, correct: true, feedback: { fr: "✨ Oui, et cela a impressionné le Pharaon, même s'il avait ses propres magiciens.", en: "✨ Yes, and it impressed Pharaoh, even though he had his own magicians." } },
          { text: { fr: "Il devient un bâton en or", en: "It becomes a golden staff" }, correct: false, feedback: { fr: "Non, ce n'était pas ça le signe.", en: "No, that wasn't the sign." } }
        ],
        verse: { fr: "Dieu dit à Moïse : Je suis celui qui suis.", en: "God said to Moses: I AM WHO I AM." }
      }
    ],
    reward: { gems: 50, badge: { id: 'appel', emoji: '🔥', name: { fr: "Sceau de l'Appel", en: 'Seal of Calling' } }, encouragement: { fr: "Ce n'est pas parce que tu te sens petit que l'appel est petit. Quelqu'un a prononcé ton nom.", en: "Just because you feel small doesn't mean the call is small. Someone has spoken your name." } }
  }
  },
  {
    id: 'lions', emoji: '🦁', scene: '🌙',
    name: { fr: 'La Nuit des Lions', en: 'The Night of Lions' },
    desc: { fr: "Une loi injuste, une fosse, des lions...", en: 'An unjust law, a pit, lions...' },
    intro: {
      fr: "Une nouvelle loi vient d'être promulguée par le Roi Darius : il est interdit de prier qui que ce soit d'autre que lui, sous peine d'être jeté dans la fosse aux lions. Un homme de Dieu continue de prier à sa fenêtre. Ses ennemis l'espionnent...",
      en: "A new law has just been promulgated by King Darius: it is forbidden to pray to anyone but him, under penalty of being thrown into the lions' den. A man of God continues to pray at his window. His enemies are spying on him..."
    },
    questions: [
      {
        text: { fr: "Quel est le nom du prophète qui a été jeté dans la fosse aux lions ?", en: "What is the name of the prophet who was thrown into the lions' den?" },
        choices: [
          { text: { fr: "Moïse", en: "Moses" }, correct: false, feedback: { fr: "Non, Moïse a vécu bien avant. Ce personnage vit à l'époque de l'Empire Perse.", en: "No, Moses lived long before. This character lives in the time of the Persian Empire." } },
          { text: { fr: "Élie", en: "Elijah" }, correct: false, feedback: { fr: "Non, Élie était un prophète avec un manteau et un char de feu.", en: "No, Elijah was a prophet with a mantle and a chariot of fire." } },
          { text: { fr: "Daniel", en: "Daniel" }, correct: true, feedback: { fr: "✨ Exact ! Daniel, le prophète qui a interprété les rêves des rois.", en: "✨ Exact! Daniel, the prophet who interpreted the dreams of kings." } }
        ],
        verse: { fr: "Daniel, sachant que l'édit était signé, entra dans sa maison et pria trois fois le jour.", en: "Daniel, knowing the decree was signed, went home and prayed three times a day." }
      },
      {
        text: { fr: "Ses ennemis le dénoncent au Roi. Le Roi, attristé, est obligé d'appliquer la loi. Daniel est jeté dans la fosse aux lions. La nuit tombe. Que se passe-t-il dans la fosse ?", en: "His enemies denounce him to the King. The King, saddened, is obliged to apply the law. Daniel is thrown into the lions' den. Night falls. What happens in the pit?" },
        choices: [
          { text: { fr: "Les lions dévorent Daniel", en: "The lions devour Daniel" }, correct: false, feedback: { fr: "Non, l'histoire ne se termine pas ainsi !", en: "No, the story doesn't end like that!" } },
          { text: { fr: "Un ange ferme la gueule des lions toute la nuit", en: "An angel shuts the lions' mouths all night" }, correct: true, feedback: { fr: "✨ Oui ! Dieu a envoyé son ange pour protéger Daniel parce qu'il avait eu confiance en Lui.", en: "✨ Yes! God sent his angel to protect Daniel because he had trusted in Him." } },
          { text: { fr: "Daniel trouve une trappe secrète pour s'échapper", en: "Daniel finds a secret trapdoor to escape" }, correct: false, feedback: { fr: "Non, Daniel n'a pas fui. Il est resté dans la fosse avec les lions.", en: "No, Daniel did not flee. He stayed in the pit with the lions." } }
        ],
        verse: { fr: "Mon Dieu a envoyé son ange et a fermé la gueule des lions.", en: "My God sent his angel and shut the mouths of the lions." }
      },
      {
        text: { fr: "Le matin, le Roi se précipite à la fosse. Il appelle Daniel. Que découvre-t-il ?", en: "In the morning, the King rushes to the pit. He calls Daniel. What does he discover?" },
        choices: [
          { text: { fr: "Daniel est mort de peur", en: "Daniel died of fear" }, correct: false, feedback: { fr: "Non, il est bien vivant !", en: "No, he is alive and well!" } },
          { text: { fr: "Daniel est vivant, sans aucune blessure", en: "Daniel is alive, without any injury" }, correct: true, feedback: { fr: "✨ Bravo ! Le Roi a alors compris que le Dieu de Daniel était le vrai Dieu.", en: "✨ Bravo! The King then understood that Daniel's God was the true God." } },
          { text: { fr: "Daniel a dompté les lions et ils dorment tous ensemble", en: "Daniel tamed the lions and they all sleep together" }, correct: false, feedback: { fr: "Ce n'est pas ce que dit le texte. C'est la protection divine qui est le miracle.", en: "That's not what the text says. It's divine protection that is the miracle." } }
        ],
        verse: { fr: "Aucune blessure ne fut trouvée sur lui, parce qu'il avait eu confiance en son Dieu.", en: "No wound was found on him, because he had trusted in his God." }
      }
    ],
    reward: { gems: 55, badge: { id: 'confiance', emoji: '🌙', name: { fr: 'Sceau de la Confiance', en: 'Seal of Trust' } }, encouragement: { fr: "Ce que tu fais dans le secret forge ce que tu deviens dans l'épreuve.", en: "What you do in secret shapes who you become in trial." } }
  },
  {
    id: 'ruth', emoji: '🌾', scene: '🌾',
    name: { fr: 'Celle qui a Choisi de Rester', en: 'The One Who Chose to Stay' },
    desc: { fr: 'Une étrangère, une promesse, un champ de blé...', en: 'A foreigner, a promise, a wheat field...' },
    intro: {
      fr: "Une femme est devenue veuve dans un pays étranger. Sa belle-mère, âgée, décide de rentrer dans son pays d'origine. Elle lui dit de retourner dans sa famille pour refaire sa vie. Mais la jeune femme refuse de la laisser seule...",
      en: "A woman is widowed in a foreign land. Her elderly mother-in-law decides to return to her homeland. She tells her to go back to her family to rebuild her life. But the young woman refuses to leave her alone..."
    },
    questions: [
      {
        text: { fr: "Quel est le nom de cette femme, une Moabite, qui a choisi de suivre sa belle-mère Naomi ?", en: "What is the name of this woman, a Moabite, who chose to follow her mother-in-law Naomi?" },
        choices: [
          { text: { fr: "Esther", en: "Esther" }, correct: false, feedback: { fr: "Non, Esther est une autre reine, bien plus tard.", en: "No, Esther is another queen, much later." } },
          { text: { fr: "Ruth", en: "Ruth" }, correct: true, feedback: { fr: "✨ Exact ! Ruth est l'étrangère qui a dit : « Où tu iras j'irai, où tu demeureras je demeurerai ; ton peuple sera mon peuple, et ton Dieu sera mon Dieu ».", en: "✨ Exact! Ruth is the foreigner who said: 'Where you go I will go, where you stay I will stay; your people will be my people, and your God my God'." } },
          { text: { fr: "Débora", en: "Deborah" }, correct: false, feedback: { fr: "Non, Débora était une juge d'Israël.", en: "No, Deborah was a judge of Israel." } }
        ],
        verse: { fr: "Où tu iras j'irai, où tu demeureras je demeurerai ; ton peuple sera mon peuple, et ton Dieu sera mon Dieu.", en: "Where you go I will go, where you stay I will stay; your people will be my people, and your God my God." }
      },
      {
        text: { fr: "De retour à Bethléem, Ruth va glaner des épis dans les champs pour nourrir sa belle-mère et elle. Qui est le propriétaire du champ qui va la remarquer et la protéger ?", en: "Back in Bethlehem, Ruth goes to glean grain in the fields to feed herself and her mother-in-law. Who is the owner of the field who notices and protects her?" },
        choices: [
          { text: { fr: "Boaz", en: "Boaz" }, correct: true, feedback: { fr: "✨ Bravo ! Boaz est un homme riche et respecté, un parent de son défunt mari. Il deviendra plus tard son époux.", en: "✨ Bravo! Boaz is a rich and respected man, a relative of her deceased husband. He will later become her husband." } },
          { text: { fr: "David", en: "David" }, correct: false, feedback: { fr: "Non, David sera leur arrière-petit-fils !", en: "No, David will be their great-grandson!" } },
          { text: { fr: "Samuel", en: "Samuel" }, correct: false, feedback: { fr: "Non, Samuel est un prophète qui viendra plus tard.", en: "No, Samuel is a prophet who comes later." } }
        ],
        verse: { fr: "Boaz dit à Ruth : Que l'Éternel te rende ce que tu as fait, et que ta récompense soit entière.", en: "Boaz said to Ruth: May the Lord repay you for what you have done, and may your reward be full." }
      },
      {
        text: { fr: "Boaz et Ruth se marient. Quel personnage très célèbre de la Bible sera leur arrière-petit-fils ?", en: "Boaz and Ruth marry. Which very famous Bible character will be their great-grandson?" },
        choices: [
          { text: { fr: "Salomon", en: "Solomon" }, correct: false, feedback: { fr: "Non, Salomon est le fils de David, c'est donc l'arrière-arrière-petit-fils.", en: "No, Solomon is David's son, so he is the great-great-grandson." } },
          { text: { fr: "Le Roi David", en: "King David" }, correct: true, feedback: { fr: "✨ Exact ! Ruth est l'arrière-grand-mère du Roi David, et donc une ancêtre de Jésus-Christ ! (Matthieu 1:5).", en: "✨ Exact! Ruth is the great-grandmother of King David, and therefore an ancestor of Jesus Christ! (Matthew 1:5)." } },
          { text: { fr: "Josué", en: "Joshua" }, correct: false, feedback: { fr: "Non, Josué a vécu avant l'époque des Juges, bien avant Ruth.", en: "No, Joshua lived before the time of the Judges, long before Ruth." } }
        ],
        verse: { fr: "Les plus grandes histoires commencent par un simple « je reste ».", en: "The greatest stories begin with a simple 'I stay'." }
      }
    ],
    reward: { gems: 45, badge: { id: 'fidelite', emoji: '🌾', name: { fr: 'Sceau de la Fidélité', en: 'Seal of Faithfulness' } }, encouragement: { fr: "Les plus grandes histoires commencent par un simple « je reste ».", en: "The greatest stories begin with a simple 'I stay'." } }
  },
  {
    id: 'esther', emoji: '👑', scene: '👑',
    name: { fr: 'La Reine qui a Risqué sa Vie', en: 'The Queen Who Risked Her Life' },
    desc: { fr: 'Un décret de mort, une reine silencieuse...', en: 'A death decree, a silent queen...' },
    intro: {
      fr: "Un décret de mort vient d'être signé. Un peuple entier est menacé d'extermination. Personne ne sait que la Reine est de ce peuple. Entrer chez le roi sans y être invitée, c'est risquer la mort...",
      en: "A death decree has just been signed. An entire people is threatened with extermination. No one knows that the Queen is of this people. Entering the king's presence uninvited means risking death..."
    },
    questions: [
      {
        text: { fr: "Quel est le nom de la reine juive qui a sauvé son peuple en Perse ?", en: "What is the name of the Jewish queen who saved her people in Persia?" },
        choices: [
          { text: { fr: "Ruth", en: "Ruth" }, correct: false, feedback: { fr: "Non, Ruth a vécu bien avant, à l'époque des Juges.", en: "No, Ruth lived long before, in the time of the Judges." } },
          { text: { fr: "Esther", en: "Esther" }, correct: true, feedback: { fr: "✨ Oui ! Esther est devenue reine de Perse et a sauvé les Juifs de l'extermination.", en: "✨ Yes! Esther became queen of Persia and saved the Jews from extermination." } },
          { text: { fr: "Marie", en: "Mary" }, correct: false, feedback: { fr: "Non, Marie est la mère de Jésus, bien plus tard.", en: "No, Mary is the mother of Jesus, much later." } }
        ],
        verse: { fr: "Qui sait si ce n'est pas pour un temps comme celui-ci que tu es parvenue à la royauté ?", en: "Who knows if it is not for such a time as this that you have come to royalty?" }
      },
      {
        text: { fr: "Pour approcher le roi et sauver son peuple, la reine organise une préparation spirituelle. Que demande-t-elle à ses proches de faire ?", en: "To approach the king and save her people, the queen organizes spiritual preparation. What does she ask her relatives to do?" },
        choices: [
          { text: { fr: "De prier et de brûler des parfums", en: "To pray and burn incense" }, correct: false, feedback: { fr: "Non, ce n'est pas exactement ça.", en: "No, that's not exactly it." } },
          { text: { fr: "De jeûner pendant trois jours et trois nuits", en: "To fast for three days and three nights" }, correct: true, feedback: { fr: "✨ Exact ! Esther 4:16 : « Jeûnez pour moi, et ne mangez ni ne buvez pendant trois jours, ni la nuit ni le jour ».", en: "✨ Exact! Esther 4:16: 'Fast for me, and do not eat or drink for three days, night or day'." } },
          { text: { fr: "De faire une offrande au Temple", en: "To make an offering at the Temple" }, correct: false, feedback: { fr: "Non, le Temple n'est pas mentionné dans ce passage.", en: "No, the Temple is not mentioned in this passage." } }
        ],
        verse: { fr: "Va, assemble tous les Juifs, et jeûnez pour moi ; puis j'entrerai chez le roi.", en: "Go, gather all the Jews, and fast for me; then I will go to the king." }
      },
      {
        text: { fr: "Quel est le nom du cousin et tuteur d'Esther, celui qui l'a élevée et qui lui a conseillé de ne pas révéler ses origines ?", en: "What is the name of Esther's cousin and guardian, the one who raised her and advised her not to reveal her origins?" },
        choices: [
          { text: { fr: "Mardochée", en: "Mordecai" }, correct: true, feedback: { fr: "✨ Bravo ! Dans le livre d'Esther, Mardochée est son cousin et tuteur. Il découvrira le complot contre le roi et sera honoré.", en: "✨ Bravo! In the book of Esther, Mordecai is her cousin and guardian. He will discover the plot against the king and be honored." } },
          { text: { fr: "Néhémie", en: "Nehemiah" }, correct: false, feedback: { fr: "Non, Néhémie est un autre personnage qui a reconstruit les murs de Jérusalem.", en: "No, Nehemiah is another character who rebuilt the walls of Jerusalem." } },
          { text: { fr: "Esdras", en: "Ezra" }, correct: false, feedback: { fr: "Non, Esdras est un scribe qui a vécu à la même époque, mais ce n'est pas lui.", en: "No, Ezra is a scribe who lived at the same time, but it's not him." } }
        ],
        verse: { fr: "Si j'ai trouvé grâce à tes yeux, ô roi, accorde-moi la vie de mon peuple.", en: "If I have found favor in your eyes, O king, grant me the life of my people." }
      }
    ],
    reward: { gems: 55, badge: { id: 'courage-esther', emoji: '👑', name: { fr: 'Sceau de la Reine', en: 'Seal of the Queen' } }, encouragement: { fr: "Tu n'es peut-être pas là pour toi. Tu es peut-être là pour un temps comme celui-ci.", en: "You may not be here for yourself. You may be here for such a time as this." } }
  },
  {
    id: 'jonas', emoji: '🐟', scene: '🌊',
    name: { fr: 'Trois Jours dans le Noir', en: 'Three Days in the Dark' },
    desc: { fr: "Un prophète en fuite, un poisson géant...", en: 'A runaway prophet, a giant fish...' },
    intro: {
      fr: "Un prophète a fui sa mission. Il s'est embarqué sur un navire pour aller le plus loin possible. Une tempête éclate. Les marins comprennent que c'est à cause de lui et le jettent à la mer. Un grand poisson l'avale...",
      en: "A prophet fled his mission. He boarded a ship to go as far away as possible. A storm breaks out. The sailors understand it's because of him and throw him into the sea. A great fish swallows him..."
    },
    questions: [
      {
        text: { fr: "Quel est le nom du prophète qui a fui sur un bateau pour ne pas aller à Ninive ?", en: "What is the name of the prophet who fled on a boat to avoid going to Nineveh?" },
        choices: [
          { text: { fr: "Jonas", en: "Jonah" }, correct: true, feedback: { fr: "✨ Oui, Jonas est le prophète qui a voulu fuir la mission que Dieu lui avait donnée.", en: "✨ Yes, Jonah is the prophet who wanted to flee the mission God had given him." } },
          { text: { fr: "Élie", en: "Elijah" }, correct: false, feedback: { fr: "Non, Élie a fui dans le désert, mais pas sur un bateau.", en: "No, Elijah fled into the desert, but not on a boat." } },
          { text: { fr: "Élisée", en: "Elisha" }, correct: false, feedback: { fr: "Non, Élisée est le successeur d'Élie.", en: "No, Elisha is Elijah's successor." } }
        ],
        verse: { fr: "Du sein de la détresse, j'ai crié vers l'Éternel, et il m'a exaucé.", en: "From the depths of distress I cried to the Lord, and he answered me." }
      },
      {
        text: { fr: "Après avoir été jeté à la mer, un grand poisson avale le prophète. Combien de temps reste-t-il dans son ventre ?", en: "After being thrown into the sea, a great fish swallows the prophet. How long does he stay in its belly?" },
        choices: [
          { text: { fr: "Une nuit et un jour", en: "One night and one day" }, correct: false, feedback: { fr: "Non, c'était plus long.", en: "No, it was longer." } },
          { text: { fr: "Trois jours et trois nuits", en: "Three days and three nights" }, correct: true, feedback: { fr: "✨ Exact ! Dans Jonas 1:17, il est écrit : « Jonas fut dans le ventre du poisson trois jours et trois nuits ».", en: "✨ Exact! In Jonah 1:17 it is written: 'Jonah was in the belly of the fish three days and three nights'." } },
          { text: { fr: "Quarante jours", en: "Forty days" }, correct: false, feedback: { fr: "Non, c'est le temps qu'il a donné à Ninive pour se repentir.", en: "No, that's the time he gave Nineveh to repent." } }
        ],
        verse: { fr: "L'Éternel parla au poisson, qui vomit Jonas sur la terre ferme.", en: "The Lord spoke to the fish, and it vomited Jonah onto dry land." }
      },
      {
        text: { fr: "Le prophète finit par obéir et va à Ninive. Le roi de la ville prend une décision radicale pour éviter la destruction. Que fait-il ?", en: "The prophet finally obeys and goes to Nineveh. The king of the city takes a radical decision to avoid destruction. What does he do?" },
        choices: [
          { text: { fr: "Il déclare la guerre à Israël", en: "He declares war on Israel" }, correct: false, feedback: { fr: "Non, ce n'est pas ce qui s'est passé.", en: "No, that's not what happened." } },
          { text: { fr: "Il ordonne un jeûne total, même pour les animaux", en: "He orders a total fast, even for the animals" }, correct: true, feedback: { fr: "✨ Bravo ! Dans Jonas 3:7-8, le roi décrète : « Que ni les hommes ni les animaux ne goûtent quoi que ce soit... »", en: "✨ Bravo! In Jonah 3:7-8, the king decrees: 'Let neither man nor beast taste anything...'" } },
          { text: { fr: "Il offre un sacrifice à Dieu", en: "He offers a sacrifice to God" }, correct: false, feedback: { fr: "Presque, mais le texte parle d'abord d'un jeûne total, y compris des bêtes.", en: "Almost, but the text first speaks of a total fast, including beasts." } }
        ],
        verse: { fr: "Les gens de Ninive crurent en Dieu, et Dieu se repentit du mal qu'il avait résolu de leur faire.", en: "The people of Nineveh believed God, and God relented from the disaster he had planned." }
      }
    ],
    reward: { gems: 50, badge: { id: 'secondes-chances', emoji: '🐟', name: { fr: 'Sceau de la Seconde Chance', en: 'Seal of Second Chances' } }, encouragement: { fr: "Tu ne sortiras pas de cette nuit le même. Les profondeurs enseignent ce que les sommets ignorent.", en: "You won't come out of this night the same. The depths teach what the heights ignore." } }
  },
  {
    id: 'noel', emoji: '🕯️', scene: '✨',
    name: { fr: "L'Enfant dans la Paille", en: 'The Child in the Straw' },
    desc: { fr: "Une nuit de lumière dans la plus simple des écuries...", en: 'A night of light in the simplest of stables...' },
    intro: {
      fr: "C'est la nuit. Des bergers gardent leurs troupeaux dans les collines. Soudain, une lumière immense les enveloppe. Une voix dit : « N'ayez pas peur ». Un sauveur est né, tout près, dans une étable. Les bergers sont invités les premiers à venir voir...",
      en: "It is night. Shepherds are tending their flocks in the hills. Suddenly, an immense light surrounds them. A voice says: 'Do not be afraid.' A savior is born, nearby, in a stable. The shepherds are invited first to come and see..."
    },
    questions: [
      {
        text: { fr: "Dans quelle ville Jésus est-il né selon les Évangiles ?", en: "In which city was Jesus born according to the Gospels?" },
        choices: [
          { text: { fr: "Bethléem", en: "Bethlehem" }, correct: true, feedback: { fr: "✨ Exact ! C'est ce qu'avait annoncé le prophète Michée des siècles auparavant.", en: "✨ Exact! This is what the prophet Micah had announced centuries before." } },
          { text: { fr: "Nazareth", en: "Nazareth" }, correct: false, feedback: { fr: "Non, Nazareth est la ville où Jésus a grandi.", en: "No, Nazareth is the city where Jesus grew up." } },
          { text: { fr: "Jérusalem", en: "Jerusalem" }, correct: false, feedback: { fr: "Non, Jérusalem est la grande ville du Temple.", en: "No, Jerusalem is the great city of the Temple." } }
        ],
        verse: { fr: "L'ange leur dit : Ne craignez point, car je vous annonce une grande joie.", en: "The angel said to them: Do not be afraid, for I bring you good news of great joy." }
      },
      {
        text: { fr: "Où les bergers trouvent-ils le bébé Jésus après l'avoir cherché ?", en: "Where do the shepherds find baby Jesus after searching for him?" },
        choices: [
          { text: { fr: "Dans un palais, entouré de gardes", en: "In a palace, surrounded by guards" }, correct: false, feedback: { fr: "Ce n'est pas là que la lumière a choisi de naître.", en: "That is not where the light chose to be born." } },
          { text: { fr: "Dans une crèche, couché dans une mangeoire", en: "In a manger, lying in a feeding trough" }, correct: true, feedback: { fr: "✨ Exact ! La plus grande grandeur s'est faite toute petite, pour venir tout près de nous.", en: "✨ Exact! The greatest greatness became very small, to come very close to us." } },
          { text: { fr: "Dans le Temple de Jérusalem", en: "In the Temple of Jerusalem" }, correct: false, feedback: { fr: "Non, c'est à Bethléem, dans une étable.", en: "No, it's in Bethlehem, in a stable." } }
        ],
        verse: { fr: "Elle enfanta son fils premier-né, l'emmaillota et le coucha dans une crèche.", en: "She gave birth to her firstborn son, wrapped him in cloths and laid him in a manger." }
      },
      {
        text: { fr: "Quels cadeaux les Mages (venus d'Orient) ont-ils offerts à l'enfant Jésus ?", en: "What gifts did the Magi (from the East) offer to the child Jesus?" },
        choices: [
          { text: { fr: "De l'or, de l'encens et de la myrrhe", en: "Gold, frankincense and myrrh" }, correct: true, feedback: { fr: "✨ Bravo ! L'or pour un Roi, l'encens pour un Dieu, la myrrhe pour un homme qui souffrira.", en: "✨ Bravo! Gold for a King, frankincense for a God, myrrh for a man who will suffer." } },
          { text: { fr: "De la nourriture et des vêtements", en: "Food and clothing" }, correct: false, feedback: { fr: "Non, ce sont des cadeaux précieux décrits dans Matthieu 2.", en: "No, these are precious gifts described in Matthew 2." } },
          { text: { fr: "De l'or, de l'argent et des pierres précieuses", en: "Gold, silver and precious stones" }, correct: false, feedback: { fr: "Non, ce ne sont pas les cadeaux mentionnés.", en: "No, these are not the gifts mentioned." } }
        ],
        verse: { fr: "Les bergers s'en retournèrent, glorifiant et louant Dieu pour tout ce qu'ils avaient vu et entendu.", en: "The shepherds returned, glorifying and praising God for all they had seen and heard." }
      }
    ],
    reward: { gems: 60, badge: { id: 'lumiere', emoji: '✨', name: { fr: 'Sceau de la Lumière', en: 'Seal of Light' } }, encouragement: { fr: "La lumière n'est pas venue dans un palais, elle est venue près de toi.", en: "Light did not come to a palace, it came close to you." } }
  },
  {
    id: 'samaritain', emoji: '🤝', scene: '🕯️',
    name: { fr: "L'Homme au Bord du Chemin", en: 'The Man on the Roadside' },
    desc: { fr: 'Deux passent, un s\'arrête...', en: 'Two pass by, one stops...' },
    intro: {
      fr: "Un homme voyage sur une route de montagne. Il est attaqué par des brigands, dépouillé et laissé à demi-mort sur le bord du chemin. Un prêtre passe, puis un autre serviteur du Temple : ils changent de côté et continuent leur route. Un troisième homme arrive...",
      en: "A man travels on a mountain road. He is attacked by robbers, stripped and left half-dead on the side of the road. A priest passes by, then another servant of the Temple: they cross to the other side and continue. A third man arrives..."
    },
    questions: [
      {
        text: { fr: "Dans la parabole de Jésus, quel est le métier (ou l'origine) de l'homme qui s'arrête pour aider le blessé ?", en: "In Jesus' parable, what is the trade (or origin) of the man who stops to help the wounded man?" },
        choices: [
          { text: { fr: "Un prêtre", en: "A priest" }, correct: false, feedback: { fr: "Non, justement, le prêtre est passé sans s'arrêter.", en: "No, precisely, the priest passed without stopping." } },
          { text: { fr: "Un Samaritain", en: "A Samaritan" }, correct: true, feedback: { fr: "✨ Exact ! Un Samaritain, quelqu'un que les Juifs méprisaient, est celui qui a eu pitié.", en: "✨ Exact! A Samaritan, someone the Jews despised, is the one who had pity." } },
          { text: { fr: "Un soldat romain", en: "A Roman soldier" }, correct: false, feedback: { fr: "Non, ce n'est pas ce que dit la parabole.", en: "No, that's not what the parable says." } }
        ],
        verse: { fr: "Un Samaritain, qui était en voyage, arriva près de lui ; et, le voyant, il fut touché de compassion.", en: "A Samaritan, on his journey, came near him; and when he saw him, he was moved with compassion." }
      },
      {
        text: { fr: "Que fait précisément le Samaritain pour soigner le blessé ?", en: "What exactly does the Samaritan do to heal the wounded man?" },
        choices: [
          { text: { fr: "Il lui donne juste une pièce et continue", en: "He just gives him a coin and moves on" }, correct: false, feedback: { fr: "Non, il fait beaucoup plus que cela.", en: "No, he does much more than that." } },
          { text: { fr: "Il bande ses plaies, verse de l'huile et du vin", en: "He bandages his wounds, pours oil and wine" }, correct: true, feedback: { fr: "✨ Bravo ! Il le charge aussi sur sa propre monture et le conduit à une auberge.", en: "✨ Bravo! He also sets him on his own animal and takes him to an inn." } },
          { text: { fr: "Il appelle les secours avec son téléphone", en: "He calls for help with his phone" }, correct: false, feedback: { fr: "À l'époque, les téléphones n'existaient pas !", en: "At that time, phones didn't exist!" } }
        ],
        verse: { fr: "Il s'approcha, banda ses plaies, versa de l'huile et du vin, le chargea sur sa propre monture.", en: "He went to him, bandaged his wounds, poured oil and wine, and set him on his own animal." }
      },
      {
        text: { fr: "À la fin de la parabole, Jésus demande : « Lequel des trois a été le prochain de celui qui est tombé entre les mains des brigands ? » Quelle est la bonne réponse ?", en: "At the end of the parable, Jesus asks: 'Which of the three was a neighbor to the man who fell into the hands of robbers?' What is the right answer?" },
        choices: [
          { text: { fr: "Celui qui a fait preuve de miséricorde (le Samaritain)", en: "The one who showed mercy (the Samaritan)" }, correct: true, feedback: { fr: "✨ Exact ! Jésus répond : « Va, et toi, fais de même ».", en: "✨ Exact! Jesus answers: 'Go and do likewise'." } },
          { text: { fr: "Le prêtre, car il connaissait la loi", en: "The priest, because he knew the law" }, correct: false, feedback: { fr: "Non, le prêtre est passé sans s'arrêter.", en: "No, the priest passed by without stopping." } },
          { text: { fr: "Le lévite, car il servait au Temple", en: "The Levite, because he served at the Temple" }, correct: false, feedback: { fr: "Non, le lévite a aussi changé de côté.", en: "No, the Levite also crossed over." } }
        ],
        verse: { fr: "Le prochain n'est pas celui qui passe, c'est celui qui s'arrête.", en: "The neighbor is not the one who passes by, but the one who stops." }
      }
    ],
    reward: { gems: 60, badge: { id: 'compassion', emoji: '🤝', name: { fr: 'Sceau de la Compassion', en: 'Seal of Compassion' } }, encouragement: { fr: "Le prochain n'est pas celui qui passe, c'est celui qui s'arrête.", en: "The neighbor is not the one who passes by, but the one who stops." } }
  }
];

var ALL_BADGES = CHAPTERS_NATIVE.map(c => c.reward.badge);
