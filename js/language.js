(function () {
  'use strict';

  var translations = {
    'About': 'Over mij', 'Projects': 'Projecten', 'Portfolio': 'Portfolio',
    'Skills': 'Vaardigheden', 'Contact': 'Contact', 'Contact Me': 'Neem contact op',
    'My Skills': 'Mijn vaardigheden', 'Here Are Some of my skills': 'Een aantal van mijn vaardigheden',
    'My Addresses': 'Contactgegevens', 'see all': 'Bekijk alle projecten',
    'Games': 'Games', 'Art': 'Kunst', 'Schools': 'Opleidingen', 'Project': 'Project',
    'What did I learn?': 'Wat heb ik geleerd?', 'My Development': 'Mijn ontwikkeling',
    'My Contributions': 'Mijn bijdrage', 'Technical Features': 'Technische onderdelen',
    'Most proud of': 'Waar ik trots op ben', 'What I Created': 'Wat ik heb gemaakt',
    'Play the Game': 'Speel het spel', 'Check out github': 'Bekijk op GitHub',
    '1 - Hard Skills': '1 - Vaardigheden', '2 - Soft skills': '2 - Persoonlijke vaardigheden',
    '3 - language': '3 - Talen', 'Unity 3 year': 'Unity – 3 jaar', 'C# 3 year': 'C# – 3 jaar',
    'HTML & CSS 1,5 years': 'HTML & CSS – 1,5 jaar', 'Photoshop 7 years': 'Photoshop – 7 jaar',
    'Blender 1,5 years': 'Blender – 1,5 jaar', 'Dutch First language': 'Nederlands – moedertaal',
    'English, Cambrige B2': 'Engels – Cambridge B2', 'Creative': 'Creatief',
    'Problem-Solving': 'Probleemoplossend', 'Creative thinking': 'Creatief denken',
    'Attention to Detail': 'Oog voor detail', 'De Klepper': 'De Klepper',
    'Bassisschool / primary school': 'Basisschool', 'VMBO / high School': 'VMBO', 'MBO / college': 'MBO',
    '3D game You are a student that doubles as a prankster.': '3D-game<br>Je speelt een student die ook graag grappen uithaalt.',
    '3D Unreal Engine Shoot them all': '3D Unreal Engine-game<br>Schiet ze allemaal neer.',
    '3D In the game, you play as a Social worker': '3D-game<br>Je speelt een hulpverlener.',
    'every body wants to play with out worries': 'Iedereen wil zorgeloos kunnen spelen.',
    '2D 3D unity game you are traped in a painting, solve puzzels to escape.': '2D- en 3D-game in Unity<br>Je zit vast in een schilderij en lost puzzels op om te ontsnappen.',
    'VR unity game Make the yummiest burgers.': 'VR-game in Unity<br>Maak de lekkerste hamburgers.',
    '3D Unity and Blender Delivery': '3D-game in Unity en Blender<br>Bezorg pakketten.',
    '2D point and click You are a cute rabbit that is on a big adventure.': '2D point-and-clickgame<br>Je speelt een schattig konijn op een groot avontuur.',
    '3D Models Iland': '3D-modellen<br>Een eiland.', '2D Sprits You are a cute rabbit that is on a big adventure.': '2D-sprites<br>Je speelt een schattig konijn op een groot avontuur.',
    'A classic 2D arcade game Navigate traffic to reach the end.': 'Een klassieke 2D-arcadegame<br>Navigeer door het verkeer en bereik de overkant.',
    '2D Sprites In the game, you play as a mineworker who jumps over obstacles': '2D-sprites<br>Je speelt een mijnwerker die over obstakels springt.',
    '3D Game · Unreal Engine': '3D-game · Unreal Engine', 'What did I learn?': 'Wat heb ik geleerd?',
    'Working with Unreal Engine': 'Werken met Unreal Engine', 'Creating and designing levels': 'Levels maken en ontwerpen',
    'Working with Blueprints': 'Werken met Blueprints', 'Creating basic gameplay mechanics': 'Basisgameplay maken',
    'Building a playable 3D game': 'Een speelbare 3D-game bouwen', '3D game environment': '3D-gameomgeving',
    'Four hidden deer': 'Vier verborgen herten', 'Shooting mechanic': 'Schietmechanisme',
    'Win condition': 'Winvoorwaarde', 'Complete playable game': 'Een complete, speelbare game',
    'Serious Game · Narrative · Choice-Based': 'Serious game · Verhaal · Keuzes',
    'Dialogue and choice system': 'Dialoog- en keuzesysteem', 'Trust, stress, and safety systems': 'Systemen voor vertrouwen, stress en veiligheid',
    'Connecting choices to game variables': 'Keuzes koppelen aan spelvariabelen',
    'Different endings based on player decisions': 'Verschillende eindes op basis van spelerskeuzes',
    'Creating assets and sprites': 'Assets en sprites maken', 'Using Scriptable Objects for game data and story': 'Scriptable Objects gebruiken voor spelgegevens en verhaal',
    'Building dialogue and choice systems in Unity': 'Dialoog- en keuzesystemen bouwen in Unity',
    'Connecting gameplay systems to player decisions': 'Gameplaysystemen koppelen aan keuzes van de speler',
    'Working with Scriptable Objects': 'Werken met Scriptable Objects', 'Creating branching endings': 'Verhaaleindes met vertakkingen maken',
    'Combining narrative design with programming': 'Verhaalontwerp combineren met programmeren',
    '3D Game · Examenproject · Unity · Blender': '3D-game · Examenproject · Unity · Blender',
    'Player movement and jumping': 'Bewegen en springen van de speler', 'Package pickup and carrying system': 'Pakketten oppakken en dragen',
    'Package weight and size mechanics': 'Spelmechanieken voor pakketgewicht en -formaat', 'Delivery system and destinations': 'Bezorgsysteem en bestemmingen',
    'Game environment and level design': 'Gameomgeving en levelontwerp', 'Developing a complete 3D game independently': 'Zelfstandig een complete 3D-game ontwikkelen',
    'Working with C# and Unity systems': 'Werken met C# en Unity-systemen', 'Using ScriptableObjects for reusable game data': 'ScriptableObjects gebruiken voor herbruikbare spelgegevens',
    'Creating interconnected gameplay systems': 'Gameplaysystemen maken die met elkaar samenwerken', 'Designing game mechanics that influence each other': 'Spelmechanieken ontwerpen die elkaar beïnvloeden',
    'Improving player feedback through UI and visual effects': 'Feedback aan de speler verbeteren met de interface en visuele effecten',
    'Accessible Mini Games · Unity · C# · Serious Games': 'Toegankelijke minigames · Unity · C# · Serious games',
    'Developed multiple mini-games': 'Meerdere minigames ontwikkeld', 'Created a treasure hunt game': 'Een schatzoekspel gemaakt',
    'Programmed gameplay mechanics': 'Gameplaymechanieken geprogrammeerd', 'Implemented player interactions': 'Spelersinteracties toegevoegd',
    "Worked with Pillo's pressure-based controls": 'Gewerkt met de druksensoren van Pillo', 'Unity and C#': 'Unity en C#',
    'Adapted games for accessibility and different users': 'Games aangepast voor toegankelijkheid en verschillende spelers',
    'Player movement': 'Beweging van de speler', 'Shooting mechanism': 'Schietmechanisme',
    'Furniture and decorations': 'Meubels en decoratie', 'Animations': 'Animaties',
    'Developing a 3D first-person game in Unity': 'Een 3D-first-persongame maken in Unity',
    'Creating player movement and shooting systems': 'Bewegings- en schietsystemen maken',
    'Using post-processing to improve the visual presentation': 'Post-processing gebruiken om het beeld te verbeteren',
    'Working together on a larger group project': 'Samenwerken aan een groter groepsproject',
    'VR Game · Unity · XR Interaction Toolkit': 'VR-game · Unity · XR Interaction Toolkit',
    'Object sockets': 'Object-sockets', 'Burger assembly system': 'Systeem om hamburgers samen te stellen',
    'Reset button prototype': 'Prototype van een resetknop', 'Step completion feedback': 'Feedback bij afgeronde stappen',
    'Turning completed steps green on the board': 'Afgeronde stappen groen maken op het bord',
    'Kitchen environment and lighting': 'Keukenomgeving en belichting', 'Recipe and cooking steps': 'Recept en kookstappen',
    'Game loop and timer': 'Gameloop en timer', 'Inheritance with Steps and BurgerManager': 'Overerving met Steps en BurgerManager',
    'Lists for Breakable and ResetPos': 'Lijsten voor Breakable en ResetPos', 'XR Interaction Toolkit': 'XR Interaction Toolkit',
    'VR object interaction and sockets': 'VR-objectinteractie en sockets', 'Cooking progression system': 'Voortgangssysteem voor het koken',
    'Coming soon...': 'Binnenkort beschikbaar…', 'Play Project Classified': 'Speel Project Classified',
    '3D Point & Click · HTML · CSS · JavaScript': '2D point-and-click · HTML · CSS · JavaScript',
    'Created all game sprites': 'Alle game-sprites gemaakt', 'Designed the visual style': 'De visuele stijl ontworpen',
    'Created characters and environments': 'Personages en omgevingen gemaakt', 'Helped with the coding': 'Geholpen met programmeren',
    'Implemented sprites into the game': 'Sprites in de game verwerkt', 'Point-and-click gameplay': 'Point-and-clickgameplay',
    'Interactive environments': 'Interactieve omgevingen', 'Multiple locations': 'Meerdere locaties', 'Sprites created in Aseprite': 'Sprites gemaakt in Aseprite',
    '2D game': '2D-game', 'Frogger is an classic arcade game where players control a frog trying to cross a busy highway and a river full of obstacles. The goal is to guide the frog to its home at the top of the screen while avoiding cars, trucks, and falling into the water. Here I\'ve done the coding and created all of the sprites for the game. game made in unity, sprites in Aseprite.': 'Frogger is een klassieke arcadespel waarin je een kikker over een drukke weg en een rivier vol obstakels leidt. Breng de kikker naar zijn huis bovenaan het scherm en ontwijk auto’s, vrachtwagens en het water. Ik heb de game geprogrammeerd en alle sprites gemaakt. De game is gemaakt in Unity; de sprites in Aseprite.'
  };

  Object.assign(translations, {
    'ProjectName': 'Projectnaam', 'name of project': 'naam van het project',
    'what type of game?': 'wat voor soort game?', 'what is the game about': 'waar gaat de game over?',
    'what did you make?': 'wat heb je gemaakt?', 'githublinkjee': 'GitHub-link',
    'Creating 3D models independently': 'Zelfstandig 3D-modellen maken',
    'Creating low-poly, game-ready assets': 'Low-poly game-assets maken',
    'Building complete 3D environments': 'Complete 3D-omgevingen bouwen',
    'Processing feedback and improving models': 'Feedback verwerken en modellen verbeteren',
    'Preparing assets for Unity': 'Assets voorbereiden voor Unity',
    'Palm tree': 'Palmboom', 'Treasure chest': 'Schatkist', 'Surfboard': 'Surfplank',
    'Wooden platform': 'Houten platform', 'Fish': 'Vis', 'Roof and seagull': 'Dak en zeemeeuw',
    'Working on a game within a very limited timeframe': 'Werken aan een game met een zeer korte deadline',
    'Working together with Game Art and Software Development students': 'Samenwerken met studenten Game Art en Software Development',
    'Developing a game in Unity': 'Een game ontwikkelen in Unity',
    'Combining 2D and 3D elements in a game': '2D- en 3D-elementen combineren in een game',
    'Dividing tasks and working efficiently as a team': 'Taken verdelen en efficiënt samenwerken',
    'Making quick design and development decisions': 'Snel ontwerp- en ontwikkelkeuzes maken',
    'Extrude, Loop Cuts, Bevel, Sculpting, Lighting, and Rendering': 'Extrude, Loop Cuts, Bevel, sculpten, belichten en renderen',
    'My Development': 'Mijn ontwikkeling', 'Most proud of': 'Waar ik trots op ben',
    'Everybody wants to play without worries': 'Iedereen wil zorgeloos kunnen spelen.',
    'In the game, you play as a Social worker': 'In de game speel je een maatschappelijk werker.',
    'In the game, you play as a social worker': 'In de game speel je een maatschappelijk werker.',
    'VR Cooking': 'VR Cooking', 'PrikkelPost': 'Prikkel Post'
  });
    "I'm": 'Ik ben', 'A Game Developer': 'gameontwikkelaar',
    'Unity 3 years': 'Unity – 3 jaar', 'C# 3 years': 'C# – 3 jaar',
    'HTML & CSS 1.5 years': 'HTML & CSS – 1,5 jaar', 'Photoshop 7 years': 'Photoshop – 7 jaar',
    'Blender 1.5 years': 'Blender – 1,5 jaar', 'Dutch – native language': 'Nederlands – moedertaal',
    '3D game You are a student that doubles as a prankster.': '3D-game<br>Je speelt een student die ook grappen uithaalt.',
    '3D Unreal Engine Shoot them all.': '3D-game in Unreal Engine<br>Schiet ze allemaal neer.',
    '3D In the game, you play as a Social worker': '3D-game<br>Je speelt een maatschappelijk werker.',
    'every body wants to play with out worries': 'Iedereen wil zorgeloos kunnen spelen.',
    '2D 3D unity game You are trapped in a painting and must solve puzzles to escape.': '2D- en 3D-game in Unity<br>Je zit vast in een schilderij en moet puzzels oplossen om te ontsnappen.',
    'VR unity game Make the yummiest burgers.': 'VR-game in Unity<br>Maak de lekkerste hamburgers.',
    '3D Unity and Blender Delivery': '3D-game in Unity en Blender<br>Pakketten bezorgen.',
    '2D point and click You are a cute rabbit that is on a big adventure.': '2D point-and-clickgame<br>Je speelt een schattig konijn op een groot avontuur.',
    '3D Models Island': '3D-modellen<br>Een eiland.',
    '2D Sprites You are a cute rabbit that is on a big adventure.': '2D-sprites<br>Je speelt een schattig konijn op een groot avontuur.',
    'A classic 2D arcade game Navigate traffic to reach the end.': 'Een klassieke 2D-arcadegame<br>Navigeer door het verkeer en bereik de overkant.',
    'Frogger is an classic arcade game where players control a frog trying to cross a busy highway and a river full of obstacles. The goal is to guide the frog to its home at the top of the screen while avoiding cars, trucks, and falling into the water. Here I\'ve done the coding and created all of the sprites for the game. game made in unity, sprites in Aseprite.': 'Frogger is een klassiek arcadespel waarin je een kikker over een drukke weg en een rivier vol obstakels leidt. Breng de kikker naar zijn huis bovenaan het scherm en ontwijk auto’s, vrachtwagens en het water. Ik heb de game geprogrammeerd en alle sprites gemaakt. De game is gemaakt in Unity; de sprites in Aseprite.',
    'Project Classified is a 3D first-person game where you play as a student who also happens to be a prankster. Your goal is to find four clues throughout the school. Once you have found all the clues, you receive a picture of someone you need to prank using your water gun.': 'Project Classified is een 3D-game in first-person waarin je een student speelt die ook graag grappen uithaalt. Je zoekt vier aanwijzingen in de school. Als je ze allemaal hebt gevonden, krijg je een foto van iemand die je met je waterpistool moet verrassen.',
    'However, you need to be careful of the janitors. They patrol the school and can make your prank much more difficult.': 'Pas wel op voor de conciërges. Ze lopen door de school en kunnen je grap een stuk lastiger maken.',
    'This project gave me experience combining 2D art and programming. Creating all the sprites myself also taught me how to keep a consistent visual style throughout a game.': 'Door dit project heb ik ervaring opgedaan met het combineren van 2D-kunst en programmeren. Doordat ik alle sprites zelf maakte, leerde ik ook hoe ik de visuele stijl van een game consistent houd.',
    'For approximately six months, I worked with Blender to learn how to independently create 3D models and environments for games.': 'Ongeveer zes maanden lang werkte ik met Blender om zelfstandig 3D-modellen en gameomgevingen te leren maken.',
    'I started with simple models and tutorials before gradually becoming more independent. I learned techniques such as Extrude, Loop Cuts, Bevel, Sculpting, Lighting, and Rendering.': 'Ik begon met eenvoudige modellen en tutorials en werd daarna steeds zelfstandiger. Ik leerde technieken zoals Extrude, Loop Cuts, Bevel, sculpten, belichten en renderen.',
    'For my final project, I created a small tropical island from scratch. I made several assets myself, including a palm tree, treasure chest, surfboard, wooden platform, rocks, bushes, a roof, and a seagull.': 'Voor mijn eindproject maakte ik vanaf nul een klein tropisch eiland. Ik maakte zelf verschillende onderdelen, zoals een palmboom, schatkist, surfplank, houten platform, rotsen, struiken, een dak en een zeemeeuw.',
    'Finally, I exported the scene to Unity. This taught me how to prepare game ready assets and solve problems with object names, origins, and Blender effects that did not transfer correctly.': 'Tot slot exporteerde ik de scène naar Unity. Zo leerde ik game-assets voorbereiden en problemen oplossen met objectnamen, oorsprongen en Blender-effecten die niet goed werden overgezet.',
    'I am especially proud of how the different parts of the project came together visually. I worked on both the technical gameplay systems and the environment, which allowed me to see how programming and visual design can work together to create a complete game experience.': 'Ik ben vooral trots op hoe de verschillende onderdelen van het project visueel samenkwamen. Ik werkte aan zowel de technische gameplay-systemen als de omgeving. Daardoor zag ik hoe programmeren en visueel ontwerp samen een complete game-ervaring kunnen vormen.',
    'This project also helped me become more comfortable working with Unity\'s 3D systems, especially when combining player movement, shooting, raycasting, and visual effects.': 'Door dit project leerde ik beter werken met de 3D-systemen van Unity, vooral bij het combineren van spelersbeweging, schieten, raycasting en visuele effecten.',
    'The biggest challenge of this project was the two-week deadline. Unlike longer projects, there was very little time to experiment or completely redesign parts of the game. This taught me how important it is to focus on the most important features first and keep the scope manageable.': 'De grootste uitdaging was de deadline van twee weken. Er was weinig tijd om te experimenteren of onderdelen van de game helemaal opnieuw te ontwerpen. Ik leerde daarom eerst de belangrijkste functies uit te werken en de omvang van het project beheersbaar te houden.',
    'Working with students from different disciplines also taught me how important communication and teamwork are during game development. The Game Art students and Software Development students each had different responsibilities, so we had to work closely together to combine the visuals and gameplay into one finished game.': 'Door met studenten uit verschillende richtingen te werken, leerde ik hoe belangrijk communicatie en teamwork zijn bij gameontwikkeling. De studenten Game Art en Software Development hadden ieder andere taken. We moesten goed samenwerken om beeld en gameplay tot één game te maken.',
    'During my internship at Hulan, I worked on several mini-games for different Pillo applications. One of the projects I created was a treasure hunt game, and Train game alongside several other smaller games.': 'Tijdens mijn stage bij Hulan werkte ik aan verschillende minigames voor Pillo-toepassingen. Ik maakte onder andere een schatzoekspel en een treinspeelspel, naast meerdere kleinere games.',
    'Pillo Play is a collection of accessible mini-games developed People with disabilities. Pillo is an interactive pillow that works as a game controller through built-in pressure sensors. Players can interact with games by squeezing, pushing, pressing, hitting or hugging the pillow.': 'Pillo Play is een verzameling toegankelijke minigames, ontwikkeld voor mensen met een beperking. Pillo is een interactief kussen dat dankzij ingebouwde druksensoren als gamecontroller werkt. Spelers kunnen de games bedienen door in het kussen te knijpen, duwen, drukken, slaan of het te omhelzen.',
    'Pillo is designed to make gaming accessible to a wide range of people, including children and adults with intellectual or multiple disabilities. The games can be played individually or together and are designed to stimulate movement, activation and action-reaction skills.': 'Pillo is bedoeld om gamen toegankelijk te maken voor veel verschillende mensen, waaronder kinderen en volwassenen met een verstandelijke of meervoudige beperking. Je kunt de games alleen of samen spelen. Ze stimuleren beweging, activiteit en reactievermogen.',
    'Working on Pillo Play taught me how to design gameplay around a different type of controller. Instead of relying on traditional buttons, keyboard controls or a touchscreen, I had to think about how physical interactions such as pressing and squeezing could become meaningful game mechanics.': 'Door aan Pillo Play te werken, leerde ik gameplay ontwerpen voor een ander soort controller. In plaats van gewone knoppen, een toetsenbord of touchscreen moest ik bedenken hoe fysieke handelingen, zoals drukken en knijpen, betekenisvolle spelmechanieken konden worden.',
    'One of the most important things I learned was how to combine storytelling and programming. Instead of making choices only change dialogue, I created systems where decisions affect game variables and influence the final outcome.': 'Een van de belangrijkste dingen die ik leerde, was verhalen vertellen combineren met programmeren. Keuzes veranderden niet alleen de dialogen: ik maakte systemen waarin beslissingen spelvariabelen en de uiteindelijke afloop beïnvloeden.',
    'This project made me more confident with Unity and C# and taught me how different systems can work together to create an interactive experience. It gave me valuable experience in both game development and narrative design.': 'Door dit project kreeg ik meer vertrouwen in Unity en C#. Ik leerde hoe verschillende systemen kunnen samenwerken aan een interactieve ervaring en deed ervaring op met zowel gameontwikkeling als verhaalontwerp.',
    'I am especially proud of how the different gameplay systems work together. The package system directly influences the player\'s movement, making each delivery feel different. I wanted to create a game that is simple to understand but still offers an interesting gameplay challenge.': 'Ik ben vooral trots op hoe de verschillende gameplay-systemen samenwerken. Het pakketsysteem beïnvloedt direct de bewegingen van de speler, waardoor elke bezorging anders voelt. Ik wilde een game maken die eenvoudig te begrijpen is en toch een interessante uitdaging biedt.',
    'Throughout this project, I improved my skills in Unity and C#, particularly in building modular systems, using ScriptableObjects and connecting different gameplay mechanics into one complete experience.': 'Tijdens dit project verbeterde ik mijn vaardigheden in Unity en C#, vooral in het bouwen van modulaire systemen, het gebruiken van ScriptableObjects en het verbinden van spelmechanieken tot één complete ervaring.',
    'This project taught me how to combine VR interaction, environment design, and gameplay systems. I also learned how to structure game data using lists, inheritance, and a non-MonoBehaviour class.': 'Dit project leerde me VR-interactie, omgevingsontwerp en gameplay-systemen te combineren. Ook leerde ik spelgegevens te structureren met lijsten, overerving en een klasse die geen MonoBehaviour gebruikt.',
    'A challenge was creating systems that worked together, such as the recipe steps, sockets, timer, and burger assembly. This helped me better understand how separate systems can work together to create one complete gameplay loop.': 'Een uitdaging was systemen goed met elkaar laten samenwerken, zoals de receptstappen, sockets, timer en het samenstellen van de hamburger. Daardoor begreep ik beter hoe losse systemen samen één complete gameplay-loop vormen.',
    'Deer Shooter was my first game made in Unreal Engine. The goal is to find and shoot four deer hidden throughout the environment. Shooting all four completes the game.': 'Deer Shooter was mijn eerste game in Unreal Engine. Het doel is om vier herten te vinden die in de omgeving verstopt zijn en ze neer te schieten. Als je ze alle vier raakt, is het spel afgelopen.',
    'I developed this project over five weeks. During this time, I learned the basics of Unreal Engine and how to create a simple playable 3D game.': 'Ik ontwikkelde dit project in vijf weken. In die tijd leerde ik de basis van Unreal Engine en hoe ik een eenvoudige, speelbare 3D-game kon maken.',
    'This project was an important first step in learning Unreal Engine. It taught me how to combine levels, Blueprints, and gameplay mechanics into a complete playable experience.': 'Dit project was een belangrijke eerste stap in het leren van Unreal Engine. Ik leerde levels, Blueprints en gameplaymechanieken combineren tot een complete speelbare ervaring.',
    'Trapped inside this mysterious world, the player has to explore the environment, overcome obstacles, and find a way to escape back to reality. The game combines elements of both 2D and 3D gameplay to create the experience.': 'In deze mysterieuze wereld moet je de omgeving verkennen, obstakels overwinnen en een weg terug naar de werkelijkheid vinden. De game combineert 2D- en 3D-gameplay.',
    'This was a group project consisting of three Game Art students and two Software Development students. One of the requirements was that the game had to be connected to the Rijksmuseum. We had only two weeks to come up with an idea, develop the game, create the assets, and finish a playable version.': 'Dit groepsproject bestond uit drie studenten Game Art en twee studenten Software Development. De game moest iets met het Rijksmuseum te maken hebben. We hadden maar twee weken om een idee te bedenken, de game te ontwikkelen, assets te maken en een speelbare versie af te ronden.',
    'I worked on the project using Unity. Because of the limited development time, teamwork and communication were especially important. We had to divide the tasks efficiently and make decisions quickly in order to finish the game within the deadline.': 'Ik werkte aan het project in Unity. Door de korte ontwikkeltijd waren teamwork en communicatie extra belangrijk. We moesten taken goed verdelen en snel beslissingen nemen om de game op tijd af te krijgen.',
    'This project was an important first step in learning Unreal Engine. It taught me how to combine levels, Blueprints, and gameplay mechanics into a complete playable experience.': 'Dit project was een belangrijke eerste stap in het leren van Unreal Engine. Ik leerde levels, Blueprints en gameplaymechanieken combineren tot een complete speelbare ervaring.',
    'For 6 months i got to work on this amazing project for my internship at Hulan.': 'Zes maanden lang mocht ik tijdens mijn stage bij Hulan aan dit mooie project werken.'
    'The biggest development was my independence. I started by relying heavily on tutorials, but i learned to choose the right tools and create models based on my own ideas.': 'Mijn grootste ontwikkeling was zelfstandiger werken. Eerst was ik sterk afhankelijk van tutorials, maar ik leerde de juiste gereedschappen te kiezen en modellen te maken vanuit mijn eigen ideeën.',
    'What did I learn?': 'Wat heb ik geleerd?',
    "I'm Fay Toonders, a software developer who loves building games and interactive experiences. I focus on creating fun, engaging projects and also have experience with HTML and a designer background. Take a look around, hope you enjoy my work!": 'Ik ben Fay Toonders, softwareontwikkelaar en ik bouw graag games en interactieve ervaringen. Ik richt me op leuke, boeiende projecten en heb ook ervaring met HTML en een achtergrond in design. Kijk gerust rond; ik hoop dat je mijn werk leuk vindt!',
    'Behind the System is a serious game about working in closed youth care. You play as Sam, a group worker who interacts with young people in a residential care environment.': 'Behind the System is een serious game over werken in de gesloten jeugdzorg. Je speelt Sam, een groepsbegeleider die contact heeft met jongeren in een woonvoorziening.',
    'Throughout the game, players make choices that affect important game variables such as trust, stress, and safety. These variables influence the characters, conversations, and eventually the ending of the game.': 'Tijdens het spel maak je keuzes die belangrijke spelvariabelen beïnvloeden, zoals vertrouwen, stress en veiligheid. Die variabelen hebben invloed op de personages, gesprekken en uiteindelijk op het einde van het spel.',
    'I got the inspiration for this project after visiting Fontys Pedagogiek, where I became interested in the challenges youth care workers can face. I wanted to turn this serious subject into an interactive experience, without making the subject itself feel like a game.': 'Ik kreeg inspiratie voor dit project na een bezoek aan Fontys Pedagogiek. Daar raakte ik geïnteresseerd in de uitdagingen waar jeugdzorgmedewerkers mee te maken kunnen krijgen. Ik wilde dit serieuze onderwerp omzetten in een interactieve ervaring, zonder het onderwerp zelf als een spel te laten voelen.',
    'I developed the game in Unity using C#. I was responsible for creating and implementing the main gameplay and narrative systems.': 'Ik ontwikkelde de game in Unity met C#. Ik was verantwoordelijk voor het maken en verwerken van de belangrijkste gameplay- en verhaalsystemen.',
    'Prikkel Post is a 3D delivery game where you play as a little hedgehog working as a postal delivery worker. Your goal is to pick up packages and deliver them to the correct destinations within the given time.': 'Prikkel Post is een 3D-bezorggame waarin je een kleine egel speelt die als postbezorger werkt. Je doel is om pakketten op te halen en ze binnen de tijd op de juiste bestemming af te leveren.',
    "However, delivering packages is not as easy as it sounds. Each package has its own weight and size, which affects the hedgehog's movement. Heavy packages make it harder to move around and prevent the hedgehog from jumping.": 'Pakketten bezorgen is alleen niet zo eenvoudig als het klinkt. Elk pakket heeft een eigen gewicht en formaat, wat invloed heeft op de bewegingen van de egel. Met zware pakketten is bewegen lastiger en kan de egel niet springen.',
    'This is an individual examination project. I was responsible for the entire development process, from designing the gameplay systems to programming and creating the game environment. Fun fact i made all the assets myself!': 'Dit is een individueel examenproject. Ik was verantwoordelijk voor het hele ontwikkelproces: van het ontwerpen van de gameplay tot het programmeren en maken van de gameomgeving. Leuk weetje: ik heb alle assets zelf gemaakt!',
    'Rabbit Adventure is a 2D point-and-click game where you play as a little rabbit exploring the neighborhood. Along the way, you can visit a ramen shop or help a neighbor.': 'Rabbit Adventure is een 2D point-and-clickgame waarin je een klein konijn speelt dat de buurt verkent. Onderweg kun je een ramenrestaurant bezoeken of een buur helpen.',
    'This was a school project that I created together with a friend. I was mainly responsible for the visual side of the game and also helped with the programming.': 'Dit was een schoolproject dat ik samen met een vriend maakte. Ik was vooral verantwoordelijk voor het visuele deel van de game en hielp ook met programmeren.',
    'VR Cooking is a VR game where the player prepares a burger by following different cooking steps. The game was made in Unity for the Oculus Quest using the XR Interaction Toolkit.': 'VR Cooking is een VR-game waarin je een hamburger maakt door verschillende kookstappen te volgen. De game is gemaakt in Unity voor de Oculus Quest met de XR Interaction Toolkit.',
    'This was a group project. During the first lesson, we switched roles between VR testing and coding. In the following lessons, we worked independently on our own parts of the game.': 'Dit was een groepsproject. Tijdens de eerste les wisselden we elkaar af met VR testen en programmeren. In de lessen daarna werkten we zelfstandig aan onze eigen onderdelen van de game.',
    'I was mainly responsible for the environment and gameplay systems. I created the kitchen, sockets, recipe system, game loop and timer, lighting, and the burger assembly system.': 'Ik was vooral verantwoordelijk voor de omgeving en gameplay-systemen. Ik maakte de keuken, sockets, het receptensysteem, de gameloop en timer, de belichting en het systeem om de hamburger samen te stellen.',
    'Everyone wants to play without worries': 'Iedereen wil zorgeloos kunnen spelen',
    'You play as a powerful wizard who has been captured by guards. They fear your power and have sealed you in a magically protected Prison in their fortress. Your goal is to escape the prison, and get to your tower? Made in unity.': 'Je speelt een machtige tovenaar die door wachters is gevangengenomen. Ze zijn bang voor je krachten en hebben je opgesloten in een magisch beveiligde gevangenis in hun fort. Ontsnap uit de gevangenis en bereik je toren. Gemaakt in Unity.',
    'English, Cambrige B2': 'Engels – Cambridge B2',
    'My Development': 'Mijn ontwikkeling', 'Most proud of': 'Waar ik trots op ben',
    'What I Created': 'Wat ik heb gemaakt', 'My Contributions': 'Mijn bijdrage',
    'Technical Features': 'Technische onderdelen', 'Play the Game': 'Speel het spel',
    'Player movement': 'Beweging van de speler', 'Shooting mechanism': 'Schietmechanisme',
    'Animations': 'Animaties', 'Furniture and decorations': 'Meubels en decoratie',
    'Creative thinking': 'Creatief denken', 'Attention to Detail': 'Oog voor detail',
    'Unity 3 year': 'Unity – 3 jaar', 'C# 3 year': 'C# – 3 jaar',
    'HTML & CSS 1,5 years': 'HTML & CSS – 1,5 jaar', 'Photoshop 7 years': 'Photoshop – 7 jaar',
    'Blender 1,5 years': 'Blender – 1,5 jaar', 'Dutch First language': 'Nederlands – moedertaal',
    'English, Cambridge B2': 'Engels – Cambridge B2'
    ,'Important features': 'Belangrijke onderdelen'
    ,'3D Unity and Blender Delivery game': '3D-game in Unity en Blender<br>Bezorgspel'
    ,'3D game You play as a powerful wizard who has been captured by guards . They fear your power and have sealed you in a magically protected Prison in their fortress. Your goal is to escape the prison, and get to your tower? Made in unity.': '3D-game<br>Je speelt een machtige tovenaar die door wachters is gevangengenomen. Ze zijn bang voor je krachten en hebben je opgesloten in een magisch beveiligde gevangenis in hun fort. Ontsnap uit de gevangenis en bereik je toren. Gemaakt in Unity.'
    ,'2D game Frogger is an classic arcade game where players control a frog trying to cross a busy highway and a river full of obstacles. The goal is to guide the frog to its home at the top of the screen while avoiding cars, trucks, and falling into the water. Here I\'ve done the coding and created all of the sprites for the game. game made in unity, sprites in Aseprite. Check out github': '2D-game<br>Frogger is een klassiek arcadespel waarin je een kikker over een drukke weg en een rivier vol obstakels leidt. Breng de kikker naar zijn huis bovenaan het scherm en ontwijk auto’s, vrachtwagens en het water. Ik heb de game geprogrammeerd en alle sprites gemaakt. De game is gemaakt in Unity; de sprites in Aseprite.<br>{{link0}}'
    ,'Project Classified is a 2D and 3D game created around the Rijksmuseum. The main idea was that the player accidentally bumps into a painting while visiting a museum. After making contact with the painting, the player is suddenly transported into the world inside the artwork.': 'Rijksmuseum Game is een 2D- en 3D-game die zich afspeelt rond het Rijksmuseum. Het idee is dat je tijdens een museumbezoek per ongeluk tegen een schilderij botst. Daarna word je plotseling meegenomen naar de wereld in het kunstwerk.'
    ,'Pillo Play is a collection of accessible mini-games developed for people with disabilities. Pillo is an interactive pillow that works as a game controller through built-in pressure sensors. Players can interact with games by squeezing, pushing, pressing, hitting or hugging the pillow.': 'Pillo Play is een verzameling toegankelijke minigames voor mensen met een beperking. Pillo is een interactief kussen dat dankzij ingebouwde druksensoren als gamecontroller werkt. Spelers kunnen de games bedienen door in het kussen te knijpen, duwen, drukken, slaan of het te omhelzen.'
    ,'Throughout the game, players make choices that affect important game variables such as trust, stress, and safety. These variables influence the characters, conversations, and eventually the ending of the game.': 'Tijdens het spel maak je keuzes die belangrijke spelvariabelen beïnvloeden, zoals vertrouwen, stress en veiligheid. Die variabelen hebben invloed op de personages, gesprekken en uiteindelijk op het einde van het spel.'
    ,'I got the inspiration for this project after visiting Fontys Pedagogiek, where I became interested in the challenges youth care workers can face. I wanted to turn this serious subject into an interactive experience, without making the subject itself feel like a game.': 'Ik kreeg inspiratie voor dit project na een bezoek aan Fontys Pedagogiek. Daar raakte ik geïnteresseerd in de uitdagingen waar jeugdzorgmedewerkers mee te maken kunnen krijgen. Ik wilde dit serieuze onderwerp omzetten in een interactieve ervaring.'
    ,'For approximately six months, I worked with Blender to learn how to independently create 3D models and environments for games.': 'Ongeveer zes maanden lang werkte ik met Blender om zelfstandig 3D-modellen en gameomgevingen te leren maken.'
    ,'I started with simple models and tutorials before gradually becoming more independent. I learned techniques such as Extrude, Loop Cuts, Bevel, Sculpting, Lighting, and Rendering.': 'Ik begon met eenvoudige modellen en tutorials en werd daarna steeds zelfstandiger. Ik leerde technieken zoals Extrude, Loop Cuts, Bevel, sculpten, belichten en renderen.'
    ,'For my final project, I created a small tropical island from scratch. I made several assets myself, including a palm tree, treasure chest, surfboard, wooden platform, rocks, bushes, a roof, and a seagull.': 'Voor mijn eindproject maakte ik vanaf nul een klein tropisch eiland. Ik maakte zelf verschillende onderdelen, zoals een palmboom, schatkist, surfplank, houten platform, rotsen, struiken, een dak en een zeemeeuw.'
    ,'Finally, I exported the scene to Unity. This taught me how to prepare game ready assets and solve problems with object names, origins, and Blender effects that did not transfer correctly.': 'Tot slot exporteerde ik de scène naar Unity. Zo leerde ik game-assets voorbereiden en problemen oplossen met objectnamen, oorsprongen en Blender-effecten die niet goed werden overgezet.'
    ,'The biggest development was my independence. I started by relying heavily on tutorials, but i learned to choose the right tools and create models based on my own ideas.': 'Mijn grootste ontwikkeling was zelfstandiger werken. Eerst was ik sterk afhankelijk van tutorials, maar ik leerde de juiste gereedschappen te kiezen en modellen te maken vanuit mijn eigen ideeën.'
    ,'After six months, I had built a strong foundation in Blender and learned how to create and prepare my own 3D assets for Game Development.': 'Na zes maanden had ik een stevige basis in Blender en wist ik hoe ik mijn eigen 3D-assets voor gameontwikkeling kon maken en voorbereiden.'
    ,'However, you need to be careful of the janitors. They patrol the school and can make your prank much more difficult.': 'Pas wel op voor de conciërges. Ze lopen door de school en kunnen je grap een stuk lastiger maken.'
    ,'This was a group project. I was mainly responsible for the technical gameplay systems and several environmental elements.': 'Dit was een groepsproject. Ik was vooral verantwoordelijk voor de technische gameplay-systemen en verschillende onderdelen van de omgeving.'
    ,'This was a school project that I created together with a friend. I was mainly responsible for the visual side of the game and also helped with the programming.': 'Dit was een schoolproject dat ik samen met een vriend maakte. Ik was vooral verantwoordelijk voor het visuele deel van de game en hielp ook met programmeren.'
    ,'VR Cooking is a VR game where the player prepares a burger by following different cooking steps. The game was made in Unity for the Oculus Quest using the XR Interaction Toolkit.': 'VR Cooking is een VR-game waarin je een hamburger maakt door verschillende kookstappen te volgen. De game is gemaakt in Unity voor de Oculus Quest met de XR Interaction Toolkit.'
    ,'The biggest challenge of this project was the two-week deadline. Unlike longer projects, there was very little time to experiment or completely redesign parts of the game. This taught me how important it is to focus on the most important features first and keep the scope manageable.': 'De grootste uitdaging was de deadline van twee weken. Er was weinig tijd om te experimenteren of onderdelen van de game opnieuw te ontwerpen. Ik leerde daarom eerst de belangrijkste functies uit te werken en de omvang van het project beheersbaar te houden.'
    ,'Working with students from different disciplines also taught me how important communication and teamwork are during game development. The Game Art students and Software Development students each had different responsibilities, so we had to work closely together to combine the visuals and gameplay into one finished game.': 'Door met studenten uit verschillende richtingen te werken, leerde ik hoe belangrijk communicatie en teamwork zijn bij gameontwikkeling. De studenten Game Art en Software Development hadden ieder andere taken. We moesten goed samenwerken om beeld en gameplay tot één game te maken.'
  });

  function normalize(value) {
    return value.replace(/\s+/g, ' ').trim();
  }

  function applyLanguage(language) {
    var isDutch = language === 'nl';
    window.siteLanguage = isDutch ? 'nl' : 'en';
    document.documentElement.lang = window.siteLanguage;
    var elements = document.querySelectorAll('h1,h2,h3,h4,p,li,span,a');
    elements.forEach(function (element) {
      if (element.closest('site-navbar')) return;
      if (!element.dataset.originalHtml) element.dataset.originalHtml = element.innerHTML;
      if (isDutch) {
        var source = document.createElement('div');
        source.innerHTML = element.dataset.originalHtml.replace(/<br\s*\/?>/gi, ' ');
        var translated = translations[normalize(source.textContent)];
        if (translated) {
          var links = source.querySelectorAll('a');
          links.forEach(function (link, index) {
            var linkText = translations[normalize(link.textContent)];
            if (linkText) link.textContent = linkText;
            translated = translated.replace('{{link' + index + '}}', link.outerHTML);
          });
          element.innerHTML = translated;
        }
      } else {
        element.innerHTML = element.dataset.originalHtml;
      }
    });
    localStorage.setItem('fay-site-language', window.siteLanguage);
  }

  window.setSiteLanguage = applyLanguage;
  window.siteLanguage = localStorage.getItem('fay-site-language') === 'nl' ? 'nl' : 'en';
  document.addEventListener('DOMContentLoaded', function () { applyLanguage(window.siteLanguage); });
})();
