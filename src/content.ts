export type Chapter = {
  number: number
  title: string
  englishTitle: string
  theme: string
  paragraphs: string[]
  translations: string[]
  vocabulary: { word: string; translation: string; category: string; pronunciation: string; example: string }[]
  grammar: { rule: string; explanation: string; example: string; practice: string }
  questions: { question: string; answers: string[]; correct: number }[]
  speaking: string[]
  writing: string
}

const storyTitles = [
  ['Une nouvelle journée', 'A New Day'], ['Ma famille', 'My Family'], ['Dans ma maison', 'At My House'],
  ['Mon meilleur ami', 'My Best Friend'], ['Une journée à Lagos', 'A Day in Lagos'],
  ['Le petit-déjeuner', 'Breakfast'], ['Au marché', 'At the Market'], ['Qu’est-ce que tu portes ?', 'What Are You Wearing?'],
  ['Une visite chez Sarah', 'A Visit with Sarah'], ['Le dimanche en famille', 'Sunday with the Family'],
  ['En route pour le centre-ville', 'On the Way Downtown'], ['Où est la banque ?', 'Where Is the Bank?'],
  ['Une nouvelle rencontre', 'A New Encounter'], ['Au restaurant', 'At the Restaurant'],
  ['Une journée au travail', 'A Day at Work'], ['John cherche un emploi', 'John Looks for a Job'],
  ['Un entretien important', 'An Important Interview'], ['Les projets de David', 'David’s Plans'],
  ['Apprendre le français', 'Learning French'], ['Une soirée entre amis', 'An Evening with Friends'],
]

const themes = ['Family / Childcare', 'Family / Childcare', 'Housing / Neighbourhood', 'Relationships / Youth', 'Travel / Tourism',
  'Food / Restaurant', 'Shopping / Services', 'Shopping / Services', 'Relationships / Youth', 'Family / Childcare',
  'Travel / Tourism', 'Economy / Consumption', 'Relationships / Youth', 'Food / Restaurant', 'Work / Career',
  'Work / Career', 'Work / Career', 'Education / Training', 'Education / Knowledge', 'Culture / Events']

const storySnippets = [
  [
    'Je m’appelle John. J’ai vingt-trois ans et j’habite à Lagos avec ma famille. À six heures du matin, je me réveille dans ma chambre pendant que le ventilateur tourne doucement. Je regarde par la fenêtre les rues encore calmes de notre quartier.',
    'Hier, j’ai reçu mon diplôme universitaire. Aujourd’hui, je dois penser à mon avenir. Je ne sais pas encore exactement ce que je veux faire, mais je crois que cette journée peut être le début d’une nouvelle direction.',
    'Je me lève, j’ouvre les rideaux et je prends une grande respiration. Ensuite, je vais dans la cuisine, où ma mère prépare du thé. Elle me demande si je veux parler de mes projets, puis elle attend ma réponse avec patience.',
    'Ma mère s’appelle Madame Grace. Je lui explique que je cherche un emploi qui correspond à mes études. Elle me dit qu’une journée peut avoir un petit objectif. Je n’ai pas besoin de connaître toute ma vie aujourd’hui, ajoute-t-elle.',
  ],
  [
    'Chaque matin, je retrouve ma famille dans la salle à manger. Je m’assois près de ma petite sœur, Ada, qui porte son uniforme scolaire. Elle a quatorze ans et elle raconte toujours ses cours avec beaucoup d’énergie.',
    'Mon père lit le journal pendant que ma mère met les assiettes sur la table. Mon père s’appelle Monsieur Daniel. Il travaille dans une entreprise qui se trouve au centre-ville, mais lorsqu’il rentre, il écoute aussi les nouvelles de chacun.',
    'Ma mère prépare souvent le thé et les œufs. Madame Grace travaille au marché, mais elle reste disponible pour notre famille. Elle est patiente, organisée et attentive à nos besoins.',
    'Ada me demande comment je me sens après l’université. Je lui réponds que je suis heureux d’avoir terminé mes études, mais que je suis parfois inquiet pour l’avenir. Cependant, je sais que je ne suis pas seul.',
  ],
  [
    'Après le petit-déjeuner, je retourne dans ma chambre. Cette pièce n’est pas très grande, mais elle contient toutes mes affaires : des livres, mes chaussures, mon sac et mon ordinateur.',
    'Sur le mur, une carte du Nigeria rappelle les voyages que j’ai faits avec mes parents. À côté, une photographie montre mes amis et moi après notre dernier examen à l’université.',
    'D’abord, je range les livres qui sont sur mon bureau. Ensuite, j’allume mon ordinateur parce que je veux préparer une liste de compétences à présenter aux employeurs.',
    'Dans le salon, le téléphone sonne. Ma mère répond, puis elle me demande de venir aider à ranger la cuisine. J’essuie la table pendant qu’elle lave les verres. À mon avis, les petites tâches donnent de l’ordre à toute la maison.',
  ],
  [
    'Mon meilleur ami s’appelle David. Il arrive chez moi presque tous les week-ends. Il frappe trois fois à la porte, puis il rit avant que je puisse répondre.',
    'David parle vite et il aime poser beaucoup de questions. Moi, je suis plutôt calme, alors nous nous comprenons bien parce que nous avons des caractères différents.',
    'Dans le salon, David me demande ce que je veux faire dans l’avenir. Je pense à la finance, à la communication et à l’enseignement. Je ne sais pas encore lequel de ces domaines me convient.',
    'David me propose un exercice simple : chaque jour, je peux noter une activité qui me donne de l’énergie. À la fin de la semaine, je pourrai mieux comprendre mes choix.',
  ],
  [
    'Ce matin, je prends un autobus jaune pour aller vers le centre-ville. À côté de moi, une vendeuse porte un grand panier de beignets.',
    'Dans les rues, les taxis klaxonnent et les marchands transportent leurs marchandises. Lagos est une ville bruyante, mais elle est aussi vivante.',
    'Je regarde par la vitre pendant que le bus avance. Je reconnais les marchés, les ponts et les immeubles modernes qui entourent les anciens quartiers.',
    'À un arrêt, un jeune homme aide une vieille dame à descendre. Ce geste est simple, mais je pense qu’il montre l’importance du respect. Enfin, j’arrive au centre avec une heure d’avance.',
  ],
  [
    'À sept heures, je rejoins ma famille dans la cuisine. Le petit-déjeuner est composé de pain, d’œufs, de fruits et de thé.',
    'Ma mère demande à chacun ce qu’il veut manger. Ada choisit des œufs pendant que je prends du pain et des bananes. Mon père explique que le petit-déjeuner donne de l’énergie au corps.',
    'Je lui raconte qu’à l’université, je mangeais souvent trop vite avant les cours. Aujourd’hui, je veux prendre mon temps parce que le repas du matin est important.',
    'Après le petit-déjeuner, j’aide à laver les assiettes. Pendant que ma mère prépare la liste des courses, je bois mon thé. Nous parlons ensuite de nos activités du jour.',
  ],
  [
    'J’accompagne ma mère au marché du quartier. Les allées sont étroites et les marchands appellent les clients.',
    'Ma mère cherche des tomates rouges, des oignons, du riz et des épices. D’abord, elle vérifie la qualité des produits. Ensuite, elle demande combien coûte un kilo.',
    'Le commerçant propose un prix, mais ma mère négocie avec le sourire. Je regarde leurs échanges pendant qu’ils parlent du poids et de la fraîcheur des légumes.',
    'À la fin, ma mère achète tout ce dont elle a besoin. Elle me donne une orange et me dit que le marché permet d’apprendre à parler avec les autres.',
  ],
  [
    'Avant une réunion avec David, je suis devant mon placard. J’hésite entre une chemise blanche et une chemise bleu clair.',
    'Ma mère entre dans ma chambre et regarde mes vêtements. Elle me conseille de choisir quelque chose de propre, de simple et de confortable.',
    'J’essaye les deux chemises. La chemise blanche est élégante, mais la chemise bleu clair correspond mieux à mon pantalon noir.',
    'Dans le miroir, j’ajoute une ceinture et je vérifie mes chaussures. Ada me demande si je prépare un entretien. Je lui réponds que je veux simplement apprendre à être présentable.',
  ],
  [
    'Je prends un taxi pour rendre visite à Sarah. Elle habite dans un appartement calme près de l’université.',
    'Sarah ouvre la porte avec un livre à la main. Elle me montre son salon, puis elle me dit qu’elle a passé la matinée à préparer un dossier pour son travail.',
    'Nous parlons de nos anciens examens et des décisions difficiles après l’université. Je lui explique que je veux trouver une activité qui correspond à mes compétences.',
    'Sarah me conseille de choisir une tâche que j’aime vraiment, car je peux changer d’avis plus tard. Avant de partir, je goûte le jus qu’elle a préparé.',
  ],
  [
    'Le dimanche matin, ma famille assiste à une messe près de la maison. Après la cérémonie, les voisins restent pour discuter.',
    'Dans l’après-midi, ma mère prépare du riz et du poulet. Toute la maison sent les oignons et les épices.',
    'Mon père propose un jeu autour de la table. Chaque personne doit raconter une bonne nouvelle de la semaine.',
    'Ada parle de son nouveau professeur pendant que ma mère évoque une amie retrouvée. Lorsque vient mon tour, je dis que je commencerai bientôt une recherche sérieuse. Personne ne donne une réponse parfaite, mais chacun écoute les autres.',
  ],
  [
    'Je quitte la maison pour rencontrer David près de la station. Je marche jusqu’à l’arrêt sous un ciel gris.',
    'Le bus est bondé. Je laisse ma place à une femme qui porte un bébé et je demande pardon à un homme derrière moi.',
    'Pendant le trajet, je regarde les marchés fermer et les bureaux s’ouvrir. Chaque quartier semble avoir son propre rythme.',
    'David m’envoie un message pour me dire qu’il est en retard. Je lui réponds avec humour : “Comme toujours.” À la descente, je cherche la boutique où il m’attend.',
  ],
  [
    'Je veux retirer de l’argent, mais je ne connais pas encore cette partie du centre-ville.',
    'Je demande à un commerçant : “Excusez-moi, où se trouve la banque, s’il vous plaît ?” Il regarde son téléphone, puis il me conseille de suivre la rue principale.',
    'Un jeune homme me montre une banque à l’autre bout du marché. Je comprends que je dois tourner à droite après le grand immeuble.',
    'Je vérifie mon portefeuille avant d’entrer. Après mon retrait, je remercie l’employée. Cette courte visite me rappelle que demander de l’aide est une compétence.',
  ],
  [
    'Dans le bus, je m’assois près d’une jeune femme qui tient un carnet de dessins. Sur la couverture, une ville est représentée en couleurs.',
    'Elle me montre son travail : elle crée des affiches pour des restaurants, des salles de concert et des associations.',
    'Elle s’appelle Linda. Elle explique qu’elle a étudié le graphisme, mais qu’elle travaille aussi comme illustratrice indépendante.',
    'Je lui parle de mon diplôme et de mes recherches d’emploi. Elle me conseille de montrer ce que je sais faire, car un bon projet doit être visible.',
  ],
  [
    'David m’invite dans un petit restaurant situé derrière une librairie. Les tables sont simples, mais les odeurs sont attirantes.',
    'J’ouvre le menu, mais je ne comprends pas tous les noms. Je demande au serveur quelle soupe est la plus légère.',
    'David commande du riz et du poisson. Je choisis une soupe locale avec du pain. Pendant le repas, nous parlons des prix et des habitudes de consommation.',
    'Je remarque que David prend des notes. Il veut ouvrir un espace culturel avec des livres, des concerts et des repas. Je trouve son projet ambitieux et intéressant.',
  ],
  [
    'Je passe mon premier jour dans un petit bureau du centre-ville. J’arrive à huit heures et je rencontre une équipe de quatre personnes.',
    'Le responsable me montre ma chaise, l’imprimante et les dossiers que je dois organiser. Au début, tout semble nouveau.',
    'Dans la matinée, je prépare une liste de clients. Je fais une pause pour vérifier les chiffres avec un collègue qui travaille dans le bureau.',
    'Une erreur apparaît sur un document. Je corrige les données et je présente un tableau plus clair à mon responsable. À la fin de la journée, je suis fatigué, mais satisfait.',
  ],
  [
    'Chez moi, j’ouvre mon ordinateur et je consulte plusieurs sites d’emploi. Je cherche des postes liés à la communication ou à la gestion.',
    'Chaque offre exige des compétences différentes. Je sélectionne trois annonces qui correspondent à mon niveau et à mes intérêts.',
    'Sarah vient chez moi pour lire mon curriculum vitae. Elle trouve une expérience importante que j’avais oubliée.',
    'Nous ajoutons cette expérience et nous réduisons les détails inutiles. Quand j’envoie ma première lettre, je suis nerveux, mais David me dit de continuer.',
  ],
  [
    'Le matin de l’entretien, je me lève plus tôt. Je relis mes notes, je bois du thé et je vérifie l’adresse une dernière fois.',
    'Dans le bus, je répète mes réponses. Je veux parler de mes études, de mes qualités et de mon désir d’apprendre.',
    'J’arrive dix minutes en avance. À la réception, une femme me demande mon nom et me propose de m’assoir.',
    'Pendant l’entretien, je réponds avec calme. Quand une question est difficile, je demande un moment pour réfléchir. À la sortie, je note les questions posées.',
  ],
  [
    'David m’invite à une réunion pour présenter son projet. Il veut créer une petite entreprise qui fait la promotion de la culture locale.',
    'Sur une grande feuille, David dessine son idée : des ateliers, des livres, des événements et des formations pour les jeunes.',
    'Je lui pose des questions sur le budget, les partenaires et les personnes intéressées. David a beaucoup d’idées, mais il a besoin d’organisation.',
    'Je propose de créer un calendrier et une liste de tâches. À la fin, nous pouvons rendre le projet plus réaliste. David me remercie parce que je l’aide à clarifier ses ambitions.',
  ],
  [
    'Après le travail, j’ouvre un cahier de français. Je commence par les salutations, les dates et les couleurs.',
    'Sur mon téléphone, j’écoute une courte phrase : “Bonjour, je m’appelle John.” Je répète cette phrase plusieurs fois.',
    'J’écris aussi une question : “Qu’est-ce que vous faites dans la vie ?” Sarah m’explique que je peux poser cette question dans beaucoup de situations.',
    'J’apprends un peu chaque jour. Certains mots sont faciles, mais d’autres demandent plusieurs essais. Je sais maintenant que le français peut m’aider à rencontrer de nouvelles personnes.',
  ],
  [
    'Le samedi soir, j’invite David et Sarah dans un petit café près de mon quartier. Nous choisissons une table dehors.',
    'Nous commandons des boissons fraîches. David raconte une journée difficile pendant que Sarah présente une nouvelle idée de voyage.',
    'Je parle de mes recherches, de mon entretien et des exercices de français que je fais chaque soir.',
    'Mes amis lèvent leurs verres. Ils disent qu’une nouvelle direction demande du courage, des erreurs et beaucoup de patience. À la fin de la soirée, Lagos est illuminé et je rentre chez moi avec une nouvelle question : que veux-je construire maintenant ?',
  ],
]

const storyTranslations = [
  [
    'My name is John. I am twenty-three years old and I live in Lagos with my family. At six in the morning, I wake up in my room while the fan turns slowly. I look through the window at the still-quiet streets of my neighbourhood.',
    'Yesterday, I received my university degree. Today, I must think about my future. I do not yet know exactly what I want to do, but I believe this day may mark the beginning of a new direction.',
    'I get up, open the curtains and take a deep breath. Then I go into the kitchen, where my mother is preparing tea. She asks whether I want to talk about my plans and patiently waits for my answer.',
    'My mother is called Madame Grace. I explain that I am looking for a job related to my studies. She tells me that a day can have one small goal. “You do not need to know your whole life today,” she says.',
  ],
  [
    'Every morning, I meet my family in the dining room. I sit beside my younger sister, Ada, who wears her school uniform. She is fourteen and always tells us about her lessons with great energy.',
    'My father reads the newspaper while my mother puts the plates on the table. My father is called Monsieur Daniel. He works in a company in the city centre, but when he comes home he listens to everyone’s news.',
    'My mother often prepares tea and eggs. Madame Grace works in the market, but she remains available to our family. She is patient, organised and attentive to our needs.',
    'Ada asks how I feel after university. I tell her that I am happy to have finished my studies, but sometimes worried about the future. However, I know that I am not alone.',
  ],
  [
    'After breakfast, I go back to my room. It is not very large, but it contains all my things: books, shoes, my bag and my computer.',
    'On the wall, a map of Nigeria recalls the trips I took with my parents. Beside it, a photograph shows my friends and me after our last university examination.',
    'First, I tidy the books on my desk. Then I switch on my computer because I want to prepare a list of skills to present to employers.',
    'In the living room, the telephone rings. My mother answers and asks me to come and help tidy the kitchen. I wipe the table while she washes the glasses. I believe that small tasks bring order to the whole house.',
  ],
  [
    'My best friend is called David. He comes to my house almost every weekend. He knocks three times at the door, then laughs before I can answer.',
    'David speaks quickly and likes to ask many questions. I am rather calm, so we understand each other well because we have different personalities.',
    'In the living room, David asks what I want to do in the future. I think about finance, communication and teaching. I still do not know which field suits me.',
    'David suggests a simple exercise: every day, I can write down an activity that gives me energy. At the end of the week, I should better understand my choices.',
  ],
  [
    'This morning, I take a yellow bus to the city centre. Beside me, a woman vendor carries a large basket of beignets.',
    'In the streets, taxis honk and merchants carry their goods. Lagos is a noisy city, but it is also full of life.',
    'I look through the window as the bus moves forward. I recognise the markets, bridges and modern buildings surrounding the older neighbourhoods.',
    'At a stop, a young man helps an elderly woman get off. The gesture is simple, but I think it shows the importance of respect. Finally, I arrive in the centre with one hour to spare.',
  ],
  [
    'At seven o’clock, I join my family in the kitchen. Breakfast consists of bread, eggs, fruit and tea.',
    'My mother asks each person what they want to eat. Ada chooses eggs, while I take bread and bananas. My father explains that breakfast gives the body energy.',
    'I tell him that at university I often ate too quickly before classes. Today, I want to take my time because the morning meal is important.',
    'After breakfast, I help wash the plates. While my mother prepares the shopping list, I drink my tea. Then we talk about our activities for the day.',
  ],
  [
    'I accompany my mother to the neighbourhood market. The aisles are narrow and the merchants call out to customers.',
    'My mother looks for red tomatoes, onions, rice and spices. First, she checks the quality of the products. Then she asks how much a kilo costs.',
    'The merchant suggests a price, but my mother bargains with a smile. I watch their exchange as they discuss weight and the freshness of the vegetables.',
    'In the end, my mother buys everything she needs. She gives me an orange and tells me that the market teaches people to speak with others.',
  ],
  [
    'Before a meeting with David, I stand in front of my wardrobe. I hesitate between a white shirt and a light-blue shirt.',
    'My mother enters my room and looks at my clothes. She advises me to choose something clean, simple and comfortable.',
    'I try on both shirts. The white shirt is elegant, but the light-blue shirt matches my black trousers better.',
    'In the mirror, I add a belt and check my shoes. Ada asks whether I am preparing for an interview. I tell her that I simply want to learn to look presentable.',
  ],
  [
    'I take a taxi to visit Sarah. She lives in a quiet apartment near the university.',
    'Sarah opens the door with a book in her hand. She shows me her living room and says she spent the morning preparing a work document.',
    'We talk about our old examinations and the difficult decisions after university. I explain that I want to find an activity that matches my skills.',
    'Sarah advises me to choose a task I really enjoy, because I can change my mind later. Before leaving, I taste the juice she prepared.',
  ],
  [
    'On Sunday morning, my family attends a mass near the house. After the ceremony, the neighbours remain to talk.',
    'In the afternoon, my mother prepares rice and chicken. The whole house smells of onions and spices.',
    'My father suggests a game around the table. Each person must share one piece of good news from the week.',
    'Ada talks about her new teacher while my mother mentions an old friend. When my turn comes, I say that I will soon begin a serious search. Nobody gives a perfect answer, but everyone listens.',
  ],
  [
    'I leave the house to meet David near the station. I walk to the stop under a grey sky.',
    'The bus is crowded. I give my seat to a woman carrying a baby and apologise to a man behind me.',
    'During the journey, I watch markets close and offices open. Each neighbourhood seems to have its own rhythm.',
    'David sends me a message saying that he is late. I answer with humour, “As usual.” At the stop, I look for the shop where he is waiting.',
  ],
  [
    'I want to withdraw money, but I do not yet know this part of the city centre.',
    'I ask a merchant, “Excuse me, where is the bank, please?” He looks at his phone and advises me to follow the main street.',
    'A young man points to a bank at the other end of the market. I understand that I must turn right after the large building.',
    'I check my wallet before going inside. After withdrawing money, I thank the employee. This brief visit reminds me that asking for help is a skill.',
  ],
  [
    'On the bus, I sit beside a young woman holding a sketchbook. On the cover, a colourful city is drawn.',
    'She shows me her work: she creates posters for restaurants, concert halls and community organisations.',
    'Her name is Linda. She explains that she studied graphic design but also works as a freelance illustrator.',
    'I tell her about my degree and my job search. She advises me to show what I can do, because a good project has to be visible.',
  ],
  [
    'David invites me to a small restaurant behind a bookshop. The tables are simple, but the smells are tempting.',
    'I open the menu, but I do not understand every name. I ask the waiter which soup is the lightest.',
    'David orders rice and fish. I choose a local soup with bread. During the meal, we discuss prices and shopping habits.',
    'I notice that David is taking notes. He wants to open a cultural space with books, concerts and meals. I find his project ambitious and interesting.',
  ],
  [
    'I spend my first day in a small office in the city centre. I arrive at eight o’clock and meet a team of four people.',
    'The manager shows me my chair, the printer and the files I need to organise. At first, everything seems new.',
    'During the morning, I prepare a client list. I take a break to check the figures with a colleague working in the office.',
    'A mistake appears in a document. I correct the data and present a clearer table to my manager. At the end of the day, I am tired but satisfied.',
  ],
  [
    'At home, I open my computer and consult several job websites. I look for positions related to communication or management.',
    'Each advertisement requires different skills. I select three listings that match my level and interests.',
    'Sarah comes to my house to read my CV. She finds important experience that I had forgotten.',
    'We add that experience and remove unnecessary details. When I send my first application letter, I am nervous, but David tells me to continue.',
  ],
  [
    'On the morning of the interview, I get up earlier. I reread my notes, drink tea and check the address one last time.',
    'On the bus, I rehearse my answers. I want to talk about my studies, my strengths and my desire to learn.',
    'I arrive ten minutes early. At reception, a woman asks my name and offers me a seat.',
    'During the interview, I answer calmly. When a question is difficult, I ask for a moment to think. On leaving, I write down the questions I was asked.',
  ],
  [
    'David invites me to a meeting to present his project. He wants to create a small business promoting local culture.',
    'On a large sheet of paper, David sketches his idea: workshops, books, events and training for young people.',
    'I ask him questions about the budget, partners and interested people. David has many ideas, but he needs organisation.',
    'I suggest creating a schedule and a task list. At the end, we can make the project more realistic. David thanks me for helping him clarify his ambitions.',
  ],
  [
    'After work, I open a French notebook. I begin with greetings, dates and colours.',
    'On my phone, I listen to a short sentence: “Hello, my name is John.” I repeat the sentence several times.',
    'I also write a question: “What do you do for a living?” Sarah explains that I can ask this question in many situations.',
    'I learn a little every day. Some words are easy, but others require several attempts. I now know that French can help me meet new people.',
  ],
  [
    'On Saturday evening, I invite David and Sarah to a café near my neighbourhood. We choose a table outside.',
    'We order cold drinks. David tells us about a difficult day while Sarah presents a new travel idea.',
    'I talk about my job search, my interview and the French exercises I do every evening.',
    'My friends raise their glasses. They say that a new direction requires courage, mistakes and a lot of patience. At the end of the evening, Lagos is lit up and I return home with a new question: what do I want to build now?',
  ],
]

const chapterVocabulary = [
  [
    { word: 'se lever', translation: 'to get up', category: 'Reflexive verb', pronunciation: 'se le-vé', example: 'John se lève à six heures.' },
    { word: 'une journée', translation: 'a day', category: 'Noun — feminine', pronunciation: 'eune jour-né', example: 'Une nouvelle journée commence.' },
    { word: 'hésiter', translation: 'to hesitate', category: 'Verb', pronunciation: 'hé-si-té', example: 'John hésite avant de répondre.' },
  ],
  [
    { word: 'la famille', translation: 'family', category: 'Noun — feminine', pronunciation: 'la fa-mi-y', example: 'La famille partage le petit-déjeuner.' },
    { word: 'inquiet', translation: 'worried', category: 'Adjective', pronunciation: 'in-ki-è', example: 'John est inquiet pour l’avenir.' },
    { word: 'écouter', translation: 'to listen', category: 'Verb', pronunciation: 'é-cou-té', example: 'Il écoute les conseils de son père.' },
  ],
  [
    { word: 'une pièce', translation: 'a room', category: 'Noun — feminine', pronunciation: 'une pi-ès', example: 'Sa chambre est une petite pièce.' },
    { word: 'ranger', translation: 'to tidy / to put away', category: 'Verb', pronunciation: 'ran-jé', example: 'John range ses livres.' },
    { word: 'autour de', translation: 'around', category: 'Preposition', pronunciation: 'o-tour de', example: 'Le quartier est calme autour de la maison.' },
  ],
  [
    { word: 'un ami', translation: 'a friend', category: 'Noun — masculine', pronunciation: 'un a-mi', example: 'David est un ami fidèle.' },
    { word: 'proposer', translation: 'to suggest', category: 'Verb', pronunciation: 'pro-po-zé', example: 'David propose un exercice.' },
    { word: 'léger', translation: 'lighter / less heavy', category: 'Adjective', pronunciation: 'lé-jé', example: 'John se sent plus léger.' },
  ],
  [
    { word: 'prendre le bus', translation: 'to take the bus', category: 'Expression', pronunciation: 'pran-dre le bus', example: 'John prend le bus vers le centre.' },
    { word: 'bruyant', translation: 'noisy', category: 'Adjective', pronunciation: 'bru-yant', example: 'Le centre-ville est bruyant.' },
    { word: 'une rue', translation: 'a street', category: 'Noun — feminine', pronunciation: 'une rue', example: 'John traverse une rue animée.' },
  ],
  [
    { word: 'déjeuner', translation: 'to have breakfast', category: 'Verb', pronunciation: 'dé-jeu-né', example: 'John déjeune avec sa famille.' },
    { word: 'sauter un repas', translation: 'to skip a meal', category: 'Expression', pronunciation: 'so-té un re-pa', example: 'Il ne saute jamais le petit-déjeuner.' },
    { word: 'un fruit', translation: 'a fruit', category: 'Noun — masculine', pronunciation: 'un frui', example: 'Il mange des fruits.' },
  ],
  [
    { word: 'le marché', translation: 'the market', category: 'Noun — masculine', pronunciation: 'le mar-ché', example: 'Madame Grace va au marché.' },
    { word: 'combien', translation: 'how much', category: 'Question word', pronunciation: 'com-bi-in', example: 'Combien coûte un kilo ?' },
    { word: 'négocier', translation: 'to bargain', category: 'Verb', pronunciation: 'né-go-si-é', example: 'Elle négocie avec le vendeur.' },
  ],
  [
    { word: 'choisir', translation: 'to choose', category: 'Verb', pronunciation: 'choa-zir', example: 'John choisit une chemise.' },
    { word: 'porté', translation: 'worn', category: 'Past participle', pronunciation: 'por-té', example: 'Ce vêtement est facilement porté.' },
    { word: 'confortable', translation: 'comfortable', category: 'Adjective', pronunciation: 'con-for-ta-ble', example: 'Cette chemise est confortable.' },
  ],
  [
    { word: 'rendre visite', translation: 'to visit', category: 'Expression', pronunciation: 'ran-dre vi-zite', example: 'John rend visite à Sarah.' },
    { word: 'conseiller', translation: 'to advise', category: 'Verb', pronunciation: 'con-sè-yé', example: 'Sarah conseille John.' },
    { word: 'relire', translation: 'to read again', category: 'Verb', pronunciation: 're-lire', example: 'Sarah va relire son courrier.' },
  ],
  [
    { word: 'dimanche', translation: 'Sunday', category: 'Noun — masculine', pronunciation: 'di-man-che', example: 'Le dimanche, la famille reste ensemble.' },
    { word: 'une nouvelle', translation: 'a piece of news', category: 'Noun — feminine', pronunciation: 'une nou-vèl', example: 'Ada donne une bonne nouvelle.' },
    { word: 'ensemble', translation: 'together', category: 'Adverb', pronunciation: 'an-san-ble', example: 'Ils prennent le repas ensemble.' },
  ],
  [
    { word: 'quitter', translation: 'to leave', category: 'Verb', pronunciation: 'ki-té', example: 'John quitte la maison.' },
    { word: 'bondé', translation: 'crowded', category: 'Adjective', pronunciation: 'bon-dé', example: 'Le bus est bondé.' },
    { word: 'un trajet', translation: 'a journey', category: 'Noun — masculine', pronunciation: 'un tra-jè', example: 'Le trajet dure une heure.' },
  ],
  [
    { word: 'où', translation: 'where', category: 'Question word', pronunciation: 'ou', example: 'Où se trouve la banque ?' },
    { word: 'se trouver', translation: 'to be located', category: 'Reflexive verb', pronunciation: 'se trou-vé', example: 'La banque se trouve ici.' },
    { word: 'demander', translation: 'to ask', category: 'Verb', pronunciation: 'de-man-dé', example: 'John demande son chemin.' },
  ],
  [
    { word: 'une rencontre', translation: 'an encounter', category: 'Noun — feminine', pronunciation: 'une ron-con-tre', example: 'John fait une nouvelle rencontre.' },
    { word: 'échanger', translation: 'to exchange', category: 'Verb', pronunciation: 'é-chan-jé', example: 'Ils échangent leurs numéros.' },
    { word: 'indépendant', translation: 'freelance / independent', category: 'Adjective', pronunciation: 'in-dé-pan-dant', example: 'Linda travaille comme illustratrice indépendante.' },
  ],
  [
    { word: 'commander', translation: 'to order', category: 'Verb', pronunciation: 'co-man-dé', example: 'John commande une soupe.' },
    { word: 'la carte', translation: 'the menu', category: 'Noun — feminine', pronunciation: 'la carte', example: 'Il ouvre la carte du restaurant.' },
    { word: 'goûter', translation: 'to taste', category: 'Verb', pronunciation: 'gou-té', example: 'Il veut goûter un plat local.' },
  ],
  [
    { word: 'un bureau', translation: 'an office', category: 'Noun — masculine', pronunciation: 'un bu-ro', example: 'John arrive dans son bureau.' },
    { word: 'une équipe', translation: 'a team', category: 'Noun — feminine', pronunciation: 'une é-kip', example: 'L’équipe accueille John.' },
    { word: 'corriger', translation: 'to correct', category: 'Verb', pronunciation: 'co-ri-jé', example: 'Il corrige les données.' },
  ],
  [
    { word: 'chercher', translation: 'to look for', category: 'Verb', pronunciation: 'cher-ché', example: 'John cherche un emploi.' },
    { word: 'une annonce', translation: 'a job listing', category: 'Noun — feminine', pronunciation: 'une a-non-se', example: 'Il lit une annonce.' },
    { word: 'envoyer', translation: 'to send', category: 'Verb', pronunciation: 'an-vo-yé', example: 'Il envoie sa candidature.' },
  ],
  [
    { word: 'un entretien', translation: 'an interview', category: 'Noun — masculine', pronunciation: 'un an-tre-ti-in', example: 'John prépare son entretien.' },
    { word: 'en avance', translation: 'early / ahead of time', category: 'Expression', pronunciation: 'an a-vance', example: 'Il arrive en avance.' },
    { word: 'répondre', translation: 'to answer', category: 'Verb', pronunciation: 'ré-pond-re', example: 'Il répond calmement.' },
  ],
  [
    { word: 'un projet', translation: 'a project', category: 'Noun — masculine', pronunciation: 'un pro-jè', example: 'David présente son projet.' },
    { word: 'organiser', translation: 'to organize', category: 'Verb', pronunciation: 'or-ga-ni-zé', example: 'John organise les tâches.' },
    { word: 'réaliste', translation: 'realistic', category: 'Adjective', pronunciation: 'ré-a-liste', example: 'Le plan devient réaliste.' },
  ],
  [
    { word: 'apprendre', translation: 'to learn', category: 'Verb', pronunciation: 'a-pran-dre', example: 'John apprend le français.' },
    { word: 'répéter', translation: 'to repeat', category: 'Verb', pronunciation: 'ré-pé-té', example: 'Il répète chaque phrase.' },
    { word: 'une phrase', translation: 'a sentence', category: 'Noun — feminine', pronunciation: 'une frâ-ze', example: 'Cette phrase est facile.' },
  ],
  [
    { word: 'réussir', translation: 'to succeed', category: 'Verb', pronunciation: 'ré-u-sir', example: 'Il réussit à parler en français.' },
    { word: 'célébrer', translation: 'to celebrate', category: 'Verb', pronunciation: 'sé-lé-bré', example: 'Les amis célèbrent les progrès.' },
    { word: 'maintenant', translation: 'now', category: 'Adverb', pronunciation: 'maine-te-nant', example: 'Maintenant, John connaît sa direction.' },
  ],
]

export const chapters: Chapter[] = storyTitles.map(([title, englishTitle], index) => ({
  number: index + 1,
  title,
  englishTitle,
  theme: themes[index],
  paragraphs: storySnippets[index],
  translations: storyTranslations[index],
  vocabulary: chapterVocabulary[index],
  grammar: {
    rule: index % 3 === 0 ? 'Le présent : habitudes et actions' : index % 3 === 1 ? 'Les verbes pronominaux' : 'Les questions avec où, combien et pourquoi',
    explanation: index % 3 === 0
      ? 'Use the present tense to describe actions happening now or repeated habits.'
      : index % 3 === 1
        ? 'Reflexive verbs use me, te, se, nous or vous before the verb.'
        : 'These question words help you ask for places, quantities and reasons.',
    example: index % 3 === 0
      ? 'John travaille. Sarah étudie. David écoute.'
      : index % 3 === 1
        ? 'Je me lève. Tu te réveilles. John se prépare.'
        : 'Où est la banque ? Combien coûte le riz ? Pourquoi John hésite-t-il ?',
    practice: index % 3 === 0
      ? 'Conjuguez « parler » : je parle, tu parles, il parle.'
      : index % 3 === 1
        ? 'Complétez : Je ___ lève à six heures. Il ___ prépare pour partir.'
        : 'Posez trois questions sur le chapitre avec où, combien et pourquoi.',
  },
  questions: [
    { question: 'Où John habite-t-il ?', answers: ['À Lagos', 'À Paris', 'À Abuja'], correct: 0 },
    { question: 'Quel ami est proche de John ?', answers: ['David', 'Louis', 'Marc'], correct: 0 },
    { question: 'Quel sujet occupe surtout John dans ce chapitre ?', answers: [englishTitle === 'A New Day' ? 'Décider comment commencer' : 'Sa vie quotidienne et ses projets', 'Partir à l’étranger', 'Acheter une voiture'], correct: 0 },
  ],
  speaking: ['Parlez de votre journée habituelle.', 'Demandez à un ami quels sont ses projets.', 'Exprimez votre opinion sur cette situation.'],
  writing: 'Écrivez quatre phrases sur une journée importante dans votre vie.',
}))
