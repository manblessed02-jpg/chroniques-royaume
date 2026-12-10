const CHAPTERS_NATIVE = [
  {
    id: 'choc-titans', emoji: '🗡️', scene: '⚔️',
    name: { fr: 'Le Choc des Titans', en: 'The Clash of Titans' },
    desc: { fr: 'Un colosse défie une armée entière...', en: 'A colossus defies an entire army...' },
    intro: {
      fr: "Une armée entière est paralysée par la peur. Un colosse de 3 mètres, couvert de bronze, défie les soldats depuis 40 jours. Personne n'ose l'affronter. C'est alors qu'un simple berger arrive au camp...",
      en: "An entire army is paralyzed by fear. A 3-meter colossus has been defying the soldiers for 40 days. Then a simple shepherd arrives at the camp..."
    },
    questions: [
      {
        text: { fr: "Quel est le nom du géant ?", en: "What is the name of the giant?" },
        choices: [
          { text: { fr: "Goliath", en: "Goliath" }, correct: true, feedback: { fr: "✨ Exact.", en: "✨ Correct." } },
          { text: { fr: "Samson", en: "Samson" }, correct: false, feedback: { fr: "Non.", en: "No." } },
          { text: { fr: "Héraclès", en: "Hercules" }, correct: false, feedback: { fr: "Non.", en: "No." } }
        ],
        verse: { fr: "Sois fort et courageux.", en: "Be strong and courageous." }
      },
      {
        text: { fr: "Quelle arme utilise-t-il ?", en: "What weapon does he use?" },
        choices: [
          { text: { fr: "Une épée", en: "A sword" }, correct: false, feedback: { fr: "Non.", en: "No." } },
          { text: { fr: "Une fronde et 5 pierres", en: "A sling and 5 stones" }, correct: true, feedback: { fr: "✨ Oui !", en: "✨ Yes!" } },
          { text: { fr: "Un arc", en: "A bow" }, correct: false, feedback: { fr: "Non.", en: "No." } }
        ],
        verse: { fr: "La bataille appartient à l'Éternel.", en: "The battle belongs to the Lord." }
      }
    ],
    reward: { gems: 30, badge: { id: 'courageux', emoji: '🦁', name: { fr: 'Sceau du Courage', en: 'Seal of Courage' } }, encouragement: { fr: "Bravo !", en: "Well done!" } }
  },
  {
    id: 'silence-mer', emoji: '🌊', scene: '⛵',
    name: { fr: 'Le Silence au Milieu de la Mer', en: 'Silence in the Middle of the Sea' },
    desc: { fr: 'Un homme fuit, une tempête éclate...', en: 'A man flees, a storm breaks...' },
    intro: {
      fr: "Un homme fuit. Il a désobéi à un appel divin et a pris un navire dans la direction opposée. Soudain, une tempête s'abat...",
      en: "A man is fleeing. He has disobeyed a divine call and taken a ship in the opposite direction. Suddenly, a storm hits..."
    },
    questions: [
      {
        text: { fr: "Quel est le nom du prophète ?", en: "What is the name of the prophet?" },
        choices: [
          { text: { fr: "Jonas", en: "Jonah" }, correct: true, feedback: { fr: "✨ Oui.", en: "✨ Yes." } },
          { text: { fr: "Élie", en: "Elijah" }, correct: false, feedback: { fr: "Non.", en: "No." } },
          { text: { fr: "Élisée", en: "Elisha" }, correct: false, feedback: { fr: "Non.", en: "No." } }
        ],
        verse: { fr: "Prenez courage !", en: "Take courage!" }
      },
      {
        text: { fr: "Combien de temps dans le poisson ?", en: "How long in the fish?" },
        choices: [
          { text: { fr: "1 jour", en: "1 day" }, correct: false, feedback: { fr: "Non.", en: "No." } },
          { text: { fr: "3 jours et 3 nuits", en: "3 days and 3 nights" }, correct: true, feedback: { fr: "✨ Exact !", en: "✨ Correct!" } },
          { text: { fr: "40 jours", en: "40 days" }, correct: false, feedback: { fr: "Non.", en: "No." } }
        ],
        verse: { fr: "L'Éternel régnera.", en: "The Lord will reign." }
      }
    ],
    reward: { gems: 35, badge: { id: 'tempete', emoji: '⚓', name: { fr: "Sceau de l'Ancre", en: 'Seal of the Anchor' } }, encouragement: { fr: "Bravo !", en: "Well done!" } }
  }
];

var ALL_BADGES = CHAPTERS_NATIVE.map(c => c.reward.badge);
