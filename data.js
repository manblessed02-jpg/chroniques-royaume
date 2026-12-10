const CHAPTERS_NATIVE = [
  {
    id: 'david-geant', emoji: '🗡️', scene: '⚔️',
    name: { fr: 'Le Géant de la Vallée', en: 'The Giant of the Valley' },
    desc: { fr: 'Un colosse menace le Royaume...', en: 'A colossus threatens the Kingdom...' },
    intro: {
      fr: "Le Royaume est en danger. Un guerrier gigantesque, haut comme trois hommes, défie tous les soldats depuis 40 jours. Personne n'ose l'affronter. Toi, le plus jeune du camp, tu ressens un feu intérieur qui te pousse à agir...",
      en: "The Kingdom is in danger. A gigantic warrior, as tall as three men, has challenged every soldier for 40 days. No one dares face him. You, the youngest in the camp, feel an inner fire urging you to act..."
    },
    questions: [
      {
        text: { fr: "Le géant se moque de ton peuple et de ta foi. Que ressens-tu au fond de toi ?", en: "The giant mocks your people and your faith. What do you feel deep inside?" },
        choices: [
          { text: { fr: "Je suis terrifié, je veux fuir.", en: "I'm terrified, I want to flee." }, correct: false, feedback: { fr: "La peur est naturelle, mais quelque chose de plus grand t'anime...", en: "Fear is natural, but something greater moves within you..." } },
          { text: { fr: "Une force plus grande que ma peur m'habite.", en: "A force greater than my fear lives within me." }, correct: true, feedback: { fr: "✨ Oui ! Le courage n'est pas l'absence de peur, c'est avancer malgré elle.", en: "✨ Yes! Courage isn't the absence of fear, it's moving forward despite it." } },
          { text: { fr: "Je m'en fiche, ce n'est pas mon problème.", en: "I don't care, it's not my problem." }, correct: false, feedback: { fr: "Parfois l'inaction est plus dangereuse que l'ennemi...", en: "Sometimes inaction is more dangerous than the enemy..." } }
        ],
        verse: { fr: "Sois fort et courageux. Ne crains rien, car l'Éternel ton Dieu est avec toi.", en: "Be strong and courageous. Do not be afraid, for the Lord your God is with you." }
      },
      {
        text: { fr: "Tu refuses l'armure trop lourde du roi. Que prends-tu à la place ?", en: "You refuse the king's heavy armor. What do you take instead?" },
        choices: [
          { text: { fr: "Une épée magique trouvée dans la forêt.", en: "A magic sword found in the forest." }, correct: false, feedback: { fr: "Ce n'est pas ce que l'histoire raconte...", en: "That's not what the story tells..." } },
          { text: { fr: "Cinq pierres lisses et une fronde.", en: "Five smooth stones and a sling." }, correct: true, feedback: { fr: "✨ Exact ! Les petites choses entre les mains de la foi peuvent tout changer.", en: "✨ Exactly! Small things in the hands of faith can change everything." } },
          { text: { fr: "Un bouclier en diamant.", en: "A diamond shield." }, correct: false, feedback: { fr: "Tu n'as pas besoin d'armes impressionnantes.", en: "You don't need impressive weapons." } }
        ],
        verse: { fr: "Ce n'est ni par la force ni par la puissance, mais par mon Esprit.", en: "Not by might nor by power, but by my Spirit." }
      },
      {
        text: { fr: "Le géant rit de toi en te voyant approcher. Quelle est ta réponse ?", en: "The giant laughs as he sees you approach. What is your answer?" },
        choices: [
          { text: { fr: "Je cours me cacher derrière les soldats.", en: "I run to hide behind the soldiers." }, correct: false, feedback: { fr: "Tu es plus grand que ta peur, souviens-toi !", en: "You are bigger than your fear, remember!" } },
          { text: { fr: "Je proclame que la victoire n'appartient pas aux plus forts.", en: "I proclaim that victory does not belong to the strongest." }, correct: true, feedback: { fr: "✨ Magnifique ! Le combat n'est pas le tien, il est plus grand que toi.", en: "✨ Beautiful! The battle is not yours, it's greater than you." } },
          { text: { fr: "Je lance ma fronde sans réfléchir.", en: "I launch my sling without thinking." }, correct: false, feedback: { fr: "L'action doit naître de la foi, pas de l'impulsivité.", en: "Action must be born of faith, not impulsiveness." } }
        ],
        verse: { fr: "La bataille appartient à l'Éternel.", en: "The battle belongs to the Lord." }
      }
    ],
    reward: { gems: 30, badge: { id: 'courageux', emoji: '🦁', name: { fr: 'Sceau du Courage', en: 'Seal of Courage' } }, encouragement: { fr: "Tu as affronté ce qui semblait impossible. Ce courage t'habitera toujours.", en: "You faced what seemed impossible. This courage will always live in you." } }
  },
  {
    id: 'naufrage', emoji: '🌊', scene: '⛵',
    name: { fr: 'La Tempête Parfaite', en: 'The Perfect Storm' },
    desc: { fr: 'Un navire, une tempête, une promesse...', en: 'A ship, a storm, a promise...' },
    intro: {
      fr: "Le bateau craque de toutes parts. La mer est déchaînée depuis des jours. Les marins ont perdu tout espoir. Toi, prisonnier à bord, tu portes un message qui pourrait sauver tout le monde...",
      en: "The boat is cracking all over. The sea has been raging for days. The sailors have lost all hope. You, a prisoner aboard, carry a message that could save everyone..."
    },
    questions: [
      {
        text: { fr: "Tout espoir semble perdu. Que fais-tu ?", en: "All hope seems lost. What do you do?" },
        choices: [
          { text: { fr: "Je me laisse emporter par le désespoir.", en: "I let despair carry me away." }, correct: false, feedback: { fr: "Le désespoir n'a jamais sauvé personne...", en: "Despair has never saved anyone..." } },
          { text: { fr: "Je me tourne vers plus grand que moi.", en: "I turn to something greater than myself." }, correct: true, feedback: { fr: "✨ Oui ! Même dans la nuit la plus noire, une lumière demeure.", en: "✨ Yes! Even in the darkest night, a light remains." } },
          { text: { fr: "Je saute à l'eau.", en: "I jump into the water." }, correct: false, feedback: { fr: "Fuir n'est pas la solution.", en: "Fleeing is not the solution." } }
        ],
        verse: { fr: "Dans ma détresse, j'ai cherché l'Éternel, et il m'a répondu.", en: "In my distress I sought the Lord, and he answered me." }
      },
      {
        text: { fr: "Les marins paniquent. Comment les rassures-tu ?", en: "The sailors panic. How do you reassure them?" },
        choices: [
          { text: { fr: "Je leur crie dessus.", en: "I yell at them." }, correct: false, feedback: { fr: "La violence n'apaise pas la tempête intérieure.", en: "Violence does not calm the inner storm." } },
          { text: { fr: "Je leur rappelle qu'aucune vie ne sera perdue.", en: "I remind them that no life will be lost." }, correct: true, feedback: { fr: "✨ Ta parole devient lumière dans leur nuit.", en: "✨ Your word becomes light in their night." } },
          { text: { fr: "Je me cache dans la cale.", en: "I hide in the hold." }, correct: false, feedback: { fr: "Les autres ont besoin de ta voix.", en: "The others need your voice." } }
        ],
        verse: { fr: "Prenez courage ! Aucun de vous ne perdra la vie.", en: "Take courage! None of you will lose your life." }
      },
      {
        text: { fr: "L'aube se lève enfin. Que comprends-tu ?", en: "Dawn finally breaks. What do you understand?" },
        choices: [
          { text: { fr: "Que j'ai eu de la chance.", en: "That I was lucky." }, correct: false, feedback: { fr: "La chance n'explique pas tout...", en: "Luck doesn't explain everything..." } },
          { text: { fr: "Qu'une main invisible nous a guidés.", en: "That an invisible hand has guided us." }, correct: true, feedback: { fr: "✨ Tu as vu au-delà de la tempête.", en: "✨ You have seen beyond the storm." } },
          { text: { fr: "Que les marins sont des héros.", en: "That the sailors are heroes." }, correct: false, feedback: { fr: "Le vrai héros n'était pas sur le pont...", en: "The real hero was not on the deck..." } }
        ],
        verse: { fr: "Ceux qui se confient en l'Éternel sont comme la montagne de Sion : elle ne chancelle point.", en: "Those who trust in the Lord are like Mount Zion: it cannot be shaken." }
      }
    ],
    reward: { gems: 35, badge: { id: 'tempete', emoji: '⚓', name: { fr: "Sceau de l'Ancre", en: 'Seal of the Anchor' } }, encouragement: { fr: "Même quand tout semble perdu, garde espoir. La tempête finit toujours par passer.", en: "Even when all seems lost, hold on to hope. The storm always passes." } }
  },
  {
    id: 'fournaise', emoji: '🔥', scene: '🔥',
    name: { fr: 'Le Feu qui Ne Brûle Pas', en: 'The Fire That Does Not Burn' },
    desc: { fr: 'Trois amis face à un roi tyrannique...', en: 'Three friends before a tyrant king...' },
    intro: {
      fr: "Le roi a ordonné à tous de s'incliner devant une statue d'or. Trois de tes amis refusent. La sentence est terrible : la fournaise ardente. Toi, tu dois choisir ton camp...",
      en: "The king has ordered everyone to bow before a golden statue. Three of your friends refuse. The sentence is terrible: the blazing furnace. You must choose your side..."
    },
    questions: [
      {
        text: { fr: "Tes amis risquent leur vie pour rester fidèles. Que choisis-tu ?", en: "Your friends risk their lives to stay faithful. What do you choose?" },
        choices: [
          { text: { fr: "Je m'incline pour sauver ma vie.", en: "I bow to save my life." }, correct: false, feedback: { fr: "Renier ce qui compte vraiment a un prix plus grand encore...", en: "Denying what truly matters has an even greater cost..." } },
          { text: { fr: "Je reste avec eux, quoi qu'il arrive.", en: "I stay with them, no matter what." }, correct: true, feedback: { fr: "✨ La véritable amitié se mesure dans l'épreuve.", en: "✨ True friendship is measured in trials." } },
          { text: { fr: "Je fuis en secret.", en: "I flee in secret." }, correct: false, feedback: { fr: "Fuir, c'est déjà choisir...", en: "Fleeing is already choosing..." } }
        ],
        verse: { fr: "Sois fidèle jusqu'à la mort, et je te donnerai la couronne de vie.", en: "Be faithful until death, and I will give you the crown of life." }
      },
      {
        text: { fr: "Le roi furieux menace. Quelle est ta réponse ?", en: "The furious king threatens. What is your answer?" },
        choices: [
          { text: { fr: "Nous ne céderons pas, même face à la mort.", en: "We will not yield, even facing death." }, correct: true, feedback: { fr: "✨ Voilà une foi qui ne tremble pas !", en: "✨ Now that is a faith that does not tremble!" } },
          { text: { fr: "Nous acceptons de nous incliner.", en: "We agree to bow." }, correct: false, feedback: { fr: "Un peu de compromis peut coûter beaucoup...", en: "A little compromise can cost a lot..." } },
          { text: { fr: "Nous implorons sa pitié.", en: "We beg for his mercy." }, correct: false, feedback: { fr: "L'humilité oui, la soumission à l'injustice non.", en: "Humility yes, submission to injustice no." } }
        ],
        verse: { fr: "Notre Dieu peut nous sauver, et même s'il ne le fait pas, nous ne servirons pas tes dieux.", en: "Our God can save us, and even if he does not, we will not serve your gods." }
      },
      {
        text: { fr: "Ils sont jetés dans le feu. Que vois-tu dans les flammes ?", en: "They are thrown into the fire. What do you see in the flames?" },
        choices: [
          { text: { fr: "Rien, juste du feu.", en: "Nothing, just fire." }, correct: false, feedback: { fr: "Regarde mieux...", en: "Look closer..." } },
          { text: { fr: "Une silhouette surnaturelle qui les protège.", en: "A supernatural figure protecting them." }, correct: true, feedback: { fr: "✨ Il y a toujours Quelqu'un dans la fournaise avec nous.", en: "✨ There is always Someone in the furnace with us." } },
          { text: { fr: "Ils sont morts.", en: "They are dead." }, correct: false, feedback: { fr: "Ce n'est pas la fin de l'histoire !", en: "That is not the end of the story!" } }
        ],
        verse: { fr: "Mais voici, je vois quatre hommes qui marchent au milieu du feu, et ils n'ont aucun mal.", en: "But look, I see four men walking in the midst of the fire, and they are unharmed." }
      }
    ],
    reward: { gems: 40, badge: { id: 'fidele', emoji: '💎', name: { fr: 'Sceau du Fidèle', en: 'Seal of the Faithful' } }, encouragement: { fr: "Reste fidèle à ce qui compte. Même dans le feu, une présence marche avec toi.", en: "Stay faithful to what matters. Even in the fire, a presence walks with you." } }
  },
  {
    id: 'fils-prodigue', emoji: '🏃', scene: '🌅',
    name: { fr: 'Le Fils qui est Revenu', en: 'The Son Who Came Home' },
    desc: { fr: 'Une route de retour, un père qui attend...', en: 'A road back, a father waiting...' },
    intro: {
      fr: "Tu as quitté ta famille pour vivre à ta façon. L'argent est parti, les amis aussi. Tu travailles maintenant dans des conditions misérables. Une seule pensée te hante : rentrer. Mais oseras-tu ?",
      en: "You left your family to live your own way. Money ran out, so did friends. Now you work in miserable conditions. One thought haunts you: going home. But will you dare?"
    },
    questions: [
      {
        text: { fr: "Tu as tout perdu. Quelle voix écoutes-tu ?", en: "You have lost everything. Which voice do you listen to?" },
        choices: [
          { text: { fr: "La voix qui dit « tu ne mérites plus rien ».", en: "The voice saying 'you no longer deserve anything'." }, correct: false, feedback: { fr: "C'est la voix de l'accusation, pas la vérité.", en: "That is the voice of accusation, not truth." } },
          { text: { fr: "La voix qui dit « reviens, l'amour t'attend ».", en: "The voice saying 'come back, love is waiting'." }, correct: true, feedback: { fr: "✨ Cette voix, elle ne t'a jamais quitté.", en: "✨ That voice has never left you." } },
          { text: { fr: "La voix qui dit « reste, ça ira mieux demain ».", en: "The voice saying 'stay, it'll be better tomorrow'." }, correct: false, feedback: { fr: "Demain sans changement n'apporte rien.", en: "Tomorrow without change brings nothing." } }
        ],
        verse: { fr: "Reviens, et je ne te regarderai plus avec colère.", en: "Return, and I will no longer look at you in anger." }
      },
      {
        text: { fr: "Sur la route du retour, loin de la maison, que vois-tu ?", en: "On the road home, far from the house, what do you see?" },
        choices: [
          { text: { fr: "Une porte fermée.", en: "A closed door." }, correct: false, feedback: { fr: "Regarde mieux au loin...", en: "Look further..." } },
          { text: { fr: "Quelqu'un qui court vers toi.", en: "Someone running toward you." }, correct: true, feedback: { fr: "✨ Il t'attendait, il t'attend depuis toujours.", en: "✨ He was waiting for you, he has always been waiting." } },
          { text: { fr: "Un juge en colère.", en: "An angry judge." }, correct: false, feedback: { fr: "L'amour ne juge pas, il accueille.", en: "Love does not judge, it welcomes." } }
        ],
        verse: { fr: "Comme il était encore loin, son père le vit et fut saisi de compassion ; il courut se jeter à son cou.", en: "While he was still far off, his father saw him and was filled with compassion; he ran and embraced him." }
      },
      {
        text: { fr: "Tu veux dire « je ne suis plus digne d'être appelé ton fils ». Que répond le père ?", en: "You want to say 'I am no longer worthy to be called your son.' What does the father answer?" },
        choices: [
          { text: { fr: "« C'est vrai, tu m'as déçu ».", en: "'That's true, you disappointed me.'" }, correct: false, feedback: { fr: "Ce n'est pas ce que le père dit...", en: "That's not what the father says..." } },
          { text: { fr: "« Mon enfant, tout ce qui est à moi est à toi ».", en: "'My child, all that I have is yours.'" }, correct: true, feedback: { fr: "✨ Tu es aimé avant tout, pas pour tes mérites.", en: "✨ You are loved above all, not for your merits." } },
          { text: { fr: "« Attends, on verra ».", en: "'Wait, we'll see.'" }, correct: false, feedback: { fr: "Le père ne fait pas attendre son enfant.", en: "The father does not make his child wait." } }
        ],
        verse: { fr: "Mon fils était mort, et il est revenu à la vie ; il était perdu, et il est retrouvé.", en: "My son was dead and is alive again; he was lost and is found." }
      }
    ],
    reward: { gems: 50, badge: { id: 'retour', emoji: '🕊️', name: { fr: "Sceau de l'Enfant Retrouvé", en: 'Seal of the Found Child' } }, encouragement: { fr: "Il n'est jamais trop tard pour rentrer. Quelqu'un t'attend toujours.", en: "It is never too late to come home. Someone is always waiting for you." } }
  },
  {
    id: 'passage-mer', emoji: '🌊', scene: '🌊',
    name: { fr: "L'Heure du Passage", en: 'The Hour of Passage' },
    desc: { fr: "Entre la mer et l'armée, un chemin impossible...", en: 'Between the sea and the army, an impossible path...' },
    intro: {
      fr: "Tu marches depuis des jours avec ton peuple, libéré de l'esclavage. Mais derrière vous, les chars de l'armée approchent. Devant vous, la mer. Ni droite ni gauche : un mur d'eau. La panique gagne tout le monde. Tu entends un souffle dans le vent...",
      en: "You have been walking for days with your people, freed from slavery. But behind you, the army's chariots approach. Before you, the sea. No right, no left: a wall of water. Panic spreads everywhere. You hear a whisper in the wind..."
    },
    questions: [
      {
        text: { fr: "La peur est totale. Une voix intérieure te dit quoi faire ?", en: "Fear is total. What does an inner voice tell you to do?" },
        choices: [
          { text: { fr: "Retourner en esclavage, au moins c'est sûr.", en: "Return to slavery, at least it's safe." }, correct: false, feedback: { fr: "La sécurité de l'esclavage n'est pas la liberté...", en: "The safety of slavery is not freedom..." } },
          { text: { fr: "Rester calme et écouter avant d'agir.", en: "Stay calm and listen before acting." }, correct: true, feedback: { fr: "✨ Le silence intérieur est souvent la première porte de la délivrance.", en: "✨ Inner silence is often the first door of deliverance." } },
          { text: { fr: "Crier plus fort que les autres.", en: "Shout louder than the others." }, correct: false, feedback: { fr: "La panique collective n'a jamais ouvert aucune mer.", en: "Collective panic has never opened any sea." } }
        ],
        verse: { fr: "Ne craignez rien, restez en place, et vous verrez la délivrance.", en: "Do not be afraid. Stand firm, and you will see deliverance." }
      },
      {
        text: { fr: "La mer ne s'ouvre pas d'un coup. Tu dois avancer. Comment ?", en: "The sea does not open all at once. You must move forward. How?" },
        choices: [
          { text: { fr: "En courant, pour traverser au plus vite.", en: "By running, to cross as fast as possible." }, correct: false, feedback: { fr: "La hâte fait trébucher dans les passages étroits.", en: "Haste makes you stumble on narrow paths." } },
          { text: { fr: "Pas à pas, en gardant confiance.", en: "Step by step, keeping trust." }, correct: true, feedback: { fr: "✨ Chaque pas est un acte de foi. Le chemin se fait en marchant.", en: "✨ Each step is an act of faith. The path is made by walking." } },
          { text: { fr: "En attendant un signe plus grand.", en: "By waiting for a bigger sign." }, correct: false, feedback: { fr: "Parfois le signe, c'est justement de commencer à marcher.", en: "Sometimes the sign is precisely to start walking." } }
        ],
        verse: { fr: "L'Éternel combattra pour vous ; vous, vous n'aurez qu'à rester calmes.", en: "The Lord will fight for you; you need only to be still." }
      },
      {
        text: { fr: "Tu es sur l'autre rive. Que retiens-tu ?", en: "You are on the other shore. What do you remember?" },
        choices: [
          { text: { fr: "Que j'ai eu de la chance.", en: "That I was lucky." }, correct: false, feedback: { fr: "La chance ne traverse pas les mers...", en: "Luck does not cross seas..." } },
          { text: { fr: "Que ce qui semblait impossible devient chemin quand on ose avancer.", en: "That what seemed impossible becomes a path when we dare to move forward." }, correct: true, feedback: { fr: "✨ Ce passage restera gravé dans la mémoire de ton peuple.", en: "✨ This passage will be carved into your people's memory forever." } },
          { text: { fr: "Que je ne veux plus jamais avoir peur.", en: "That I never want to be afraid again." }, correct: false, feedback: { fr: "La peur reviendra, mais tu sauras quoi faire d'elle.", en: "Fear will return, but you will know what to do with it." } }
        ],
        verse: { fr: "L'Éternel régnera à jamais et pour toujours.", en: "The Lord will reign forever and ever." }
      }
    ],
    reward: { gems: 45, badge: { id: 'passage', emoji: '🌊', name: { fr: 'Sceau du Passage', en: 'Seal of Passage' } }, encouragement: { fr: "Les mers ne s'ouvrent pas devant les spectateurs, mais devant ceux qui marchent.", en: "Seas do not open before spectators, but before those who walk." } }
  },
  {
    id: 'buisson', emoji: '🌿', scene: '🔥',
    name: { fr: 'Le Buisson qui Brûle', en: 'The Burning Bush' },
    desc: { fr: "Une voix dans le désert t'appelle par ton nom...", en: 'A voice in the desert calls you by name...' },
    intro: {
      fr: "Tu gardes les troupeaux dans la montagne. Soudain, un buisson s'embrase — mais il ne se consume pas. Fasciné, tu t'approches. Une voix t'appelle par ton nom. Tu retires tes sandales : ce lieu est sacré.",
      en: "You are tending the flock in the mountains. Suddenly, a bush bursts into flame — but it is not consumed. Fascinated, you approach. A voice calls you by name. You remove your sandals: this place is holy."
    },
    questions: [
      {
        text: { fr: "La voix t'appelle. Comment réponds-tu ?", en: "The voice calls you. How do you respond?" },
        choices: [
          { text: { fr: "Je me cache, effrayé.", en: "I hide, afraid." }, correct: false, feedback: { fr: "La voix ne vient pas pour te perdre, mais pour te confier quelque chose.", en: "The voice does not come to lose you, but to entrust you with something." } },
          { text: { fr: "Me voici, je t'écoute.", en: "Here I am, I am listening." }, correct: true, feedback: { fr: "✨ Voilà la réponse qui ouvre les plus grandes histoires.", en: "✨ That is the answer that opens the greatest stories." } },
          { text: { fr: "Je demande qui parle avant tout.", en: "I ask who is speaking before anything." }, correct: false, feedback: { fr: "Parfois la présence précède la compréhension.", en: "Sometimes presence precedes understanding." } }
        ],
        verse: { fr: "Moïse, Moïse ! — Me voici.", en: "Moses, Moses! — Here I am." }
      },
      {
        text: { fr: "La voix te confie une mission bien plus grande que toi. Que réponds-tu ?", en: "The voice entrusts you with a mission far greater than you. What do you say?" },
        choices: [
          { text: { fr: "« Je ne suis personne, choisis quelqu'un d'autre ».", en: "'I am nobody, choose someone else.'" }, correct: false, feedback: { fr: "C'est souvent l'humilité qui est choisie, pas la force... mais l'humilité doit oser.", en: "It is often humility that is chosen, not strength... but humility must dare." } },
          { text: { fr: "« Qui suis-je pour une telle mission ? » puis j'accepte.", en: "'Who am I for such a mission?' then I accept." }, correct: true, feedback: { fr: "✨ Reconnaître sa petitesse ET avancer : voilà la vraie grandeur.", en: "✨ Recognizing one's smallness AND moving forward: that is true greatness." } },
          { text: { fr: "« Je suis prêt, je n'ai besoin de personne ».", en: "'I am ready, I need no one.'" }, correct: false, feedback: { fr: "L'orgueil ne mène jamais à la Terre Promise.", en: "Pride never leads to the Promised Land." } }
        ],
        verse: { fr: "Je serai avec toi.", en: "I will be with you." }
      },
      {
        text: { fr: "Tu demandes un signe. Que découvres-tu ?", en: "You ask for a sign. What do you discover?" },
        choices: [
          { text: { fr: "Que le signe est déjà là : le buisson qui brûle.", en: "That the sign is already here: the burning bush." }, correct: true, feedback: { fr: "✨ Dieu n'est pas loin. Il est là, maintenant, dans ce qui brûle sans se consumer.", en: "✨ God is not far. He is here, now, in what burns without being consumed." } },
          { text: { fr: "Qu'il faut attendre un signe plus grand.", en: "That one must wait for a greater sign." }, correct: false, feedback: { fr: "Le plus grand signe est souvent sous nos yeux.", en: "The greatest sign is often right before our eyes." } },
          { text: { fr: "Que les signes n'existent pas.", en: "That signs do not exist." }, correct: false, feedback: { fr: "Tu es en train de parler à un buisson en feu sans être brûlé.", en: "You are speaking to a burning bush without being burned." } }
        ],
        verse: { fr: "Dieu dit à Moïse : Je suis celui qui suis.", en: "God said to Moses: I AM WHO I AM." }
      }
    ],
    reward: { gems: 50, badge: { id: 'appel', emoji: '🔥', name: { fr: "Sceau de l'Appel", en: 'Seal of Calling' } }, encouragement: { fr: "Ce n'est pas parce que tu te sens petit que l'appel est petit. Quelqu'un a prononcé ton nom.", en: "Just because you feel small doesn't mean the call is small. Someone has spoken your name." } }
  },
  {
    id: 'lions', emoji: '🦁', scene: '🌙',
    name: { fr: 'La Nuit des Lions', en: 'The Night of Lions' },
    desc: { fr: "Prier quand c'est interdit — la foi au prix fort...", en: 'Praying when forbidden — faith at a high cost...' },
    intro: {
      fr: "Une nouvelle loi interdit de prier autre que le roi. Ceux qui n'obéissent pas sont jetés dans la fosse aux lions. Tu as continué à prier, comme toujours, à ta fenêtre. On t'a vu. On vient te chercher. La nuit tombe, la fosse s'ouvre...",
      en: "A new law forbids praying to anyone but the king. Those who disobey are thrown into the lions' den. You kept praying, as always, at your window. You were seen. They are coming for you. Night falls, the pit opens..."
    },
    questions: [
      {
        text: { fr: "La loi est claire. Que fais-tu ?", en: "The law is clear. What do you do?" },
        choices: [
          { text: { fr: "Je prie en secret, caché.", en: "I pray in secret, hidden." }, correct: false, feedback: { fr: "Parfois la fidélité se mesure dans la lumière, pas dans l'ombre.", en: "Sometimes faithfulness is measured in light, not shadow." } },
          { text: { fr: "Je continue à prier, comme chaque jour.", en: "I keep praying, as every day." }, correct: true, feedback: { fr: "✨ Une habitude de foi est une forteresse intérieure.", en: "✨ A habit of faith is an inner fortress." } },
          { text: { fr: "J'arrête de prier jusqu'à la fin de la loi.", en: "I stop praying until the law ends." }, correct: false, feedback: { fr: "Renoncer un peu, c'est souvent renoncer beaucoup.", en: "Giving up a little is often giving up a lot." } }
        ],
        verse: { fr: "Daniel, sachant que l'édit était signé, entra dans sa maison et pria trois fois le jour.", en: "Daniel, knowing the decree was signed, went home and prayed three times a day." }
      },
      {
        text: { fr: "Dans la fosse, dans le noir, qu'est-ce qui te fait tenir ?", en: "In the pit, in the dark, what keeps you going?" },
        choices: [
          { text: { fr: "La colère contre ceux qui m'ont dénoncé.", en: "Anger at those who denounced me." }, correct: false, feedback: { fr: "La colère brûle et ne réchauffe pas.", en: "Anger burns without warming." } },
          { text: { fr: "La présence de Quelqu'un qui n'est pas visible.", en: "The presence of Someone unseen." }, correct: true, feedback: { fr: "✨ La foi est la certitude des choses qu'on ne voit pas.", en: "✨ Faith is the assurance of things not seen." } },
          { text: { fr: "Le regret de ne pas avoir fui.", en: "Regret for not fleeing." }, correct: false, feedback: { fr: "Les
