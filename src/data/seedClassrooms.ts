import type { ClassroomData } from '../types/classroom';

export const HERO_WORKBENCH_IMAGE =
  '/src/assets/images/classroom_hero_workbench_1796144855420.jpg';

export const CURATED_CLASSROOMS: ClassroomData[] = [
  {
    id: 'curated-electricity',
    topic: 'How Electricity Works',
    learningStyle: 'Step-by-Step Analogies',
    startingLevel: 'Total Beginner',
    savedNotesInput: '',
    createdAt: '2026-12-01T08:00:00.000Z',
    updatedAt: '2026-12-01T08:00:00.000Z',
    coverImage: '/src/assets/images/topic_electricity_circuit_1796144855994.jpg',
    isCurated: true,
    welcome: {
      greeting:
        'Welcome to your Electricity Classroom! Forget scary physics equations for a moment—today we are going to picture electricity as something you already understand completely: water moving through garden pipes.',
      savedNotesRecap:
        'Fresh start! You have no prior notes pasted in yet. Click any step in the roadmap below, and pin ideas at the bottom to save for next time.',
      activeStepIndex: 0,
      roadmap: [
        {
          stepNumber: 1,
          title: 'The Push & The Loop (Voltage)',
          summary: 'Why electrons need a pump and a closed track before anything lights up.',
          estimatedMinutes: 6,
        },
        {
          stepNumber: 2,
          title: 'Flow & Narrow Pipes (Current & Resistance)',
          summary: 'How wire thickness and material control how much work electricity does.',
          estimatedMinutes: 7,
        },
        {
          stepNumber: 3,
          title: 'AC vs. DC in Your Home',
          summary: 'Why wall outlets push back and forth while phone batteries push one way.',
          estimatedMinutes: 6,
        },
        {
          stepNumber: 4,
          title: 'Breakers, Switches & Everyday Safety',
          summary: 'How a tiny metal strip protects an entire house from overheating.',
          estimatedMinutes: 5,
        },
      ],
    },
    coreLesson: {
      stepTitle: 'The Push & The Loop (Voltage)',
      styleLabel: 'Taught through Step-by-Step Analogies',
      openingHook:
        'Imagine a circular water park lazy river filled from edge to edge with floating inner tubes. Even if the pool is packed with tubes, nothing moves until a water pump starts pushing—and if someone drops a concrete wall across the channel, every single tube stops at once.',
      blocks: [
        {
          heading: '1. Electrons are already sitting inside the wire',
          narrative:
            'A common myth is that a battery creates electricity out of thin air and shoots it into an empty copper wire. In reality, copper wires are already packed full of tiny charged particles called electrons—just like a garden hose already full of water waiting behind the nozzle.',
          keyExample:
            'When you flip a wall switch, light appears instantly not because an electron sprinted from the power plant, but because all the electrons in the wire nudged forward together like marbles in a full tube.',
          quickCheckQuestion:
            'If a wire is already full of electrons, what is the battery actually adding to the circuit?',
        },
        {
          heading: '2. Voltage is the "height of the waterfall"',
          narrative:
            'Voltage (measured in volts) is simply electrical pressure—how hard the pump pushes. A small 1.5-volt AA battery is like a gentle backyard fountain pump, while a 12-volt car battery is like a fire-hydrant booster.',
          keyExample:
            'You can have high pressure (voltage) even when nothing is flowing yet—like a capped water bottle squeezed tight or a wall outlet waiting with nothing plugged in.',
          quickCheckQuestion:
            'Why does a 9-volt battery make a buzzer louder than a single 1.5-volt battery?',
        },
        {
          heading: '3. No complete circle, no movement',
          narrative:
            'Electricity refuses to leave home unless it has a clear path back. A battery has a plus end and a minus end; flipping a light switch open literally cuts a small air gap in the track so electrons cannot complete the round trip.',
          keyExample:
            'Look at any power cord: there are always at least two prongs and two wires tucked together—one lane heading out to your toaster, and one lane returning home.',
          quickCheckQuestion:
            'Why can a bird sit safely on a single high-voltage power line without getting shocked?',
        },
      ],
      takeawayBridge:
        'Now that you can picture the pump and the closed track, let us map every piece side by side in the Visual Learning Lab.',
    },
    visualLab: {
      title: 'The Water-Pipe Circuit Loop',
      diagramKind: 'flowchart',
      caption: 'Click any stage below to see how electrical pressure turns into useful light.',
      nodes: [
        {
          id: 'pump',
          label: 'Battery (Pump)',
          role: 'Creates Voltage',
          detail: 'Uses chemistry to lift electrons to higher pressure on one side, creating a steady push.',
          metricOrValue: '1.5 V – 9 V push',
        },
        {
          id: 'switch',
          label: 'Switch (Gate)',
          role: 'Opens or Closes Track',
          detail: 'Bridges the copper road when ON; leaves an air gap when OFF so all tubes halt immediately.',
          metricOrValue: 'Closed = Flow',
        },
        {
          id: 'bulb',
          label: 'Bulb Filament (Waterwheel)',
          role: 'Turns Flow into Light',
          detail: 'A super-thin coil squeezes the moving electrons, heating up until it glows bright warm white.',
          metricOrValue: 'Work & Heat',
        },
        {
          id: 'return',
          label: 'Return Wire (Back Lane)',
          role: 'Completes the Circle',
          detail: 'Carries low-pressure electrons back to the battery so the pump can lift them again.',
          metricOrValue: '0 V return',
        },
      ],
      asciiDiagram: [
        '   (+) [ BATTERY PUMP ] ====> High Pressure (Voltage) ====> [ SWITCH: ON ]',
        '          ^                                                      |',
        '          |                                                      v',
        '   Return Lane (0V) <==== [ LIGHT BULB FILAMENT ] <==== Moving Flow (Current)',
      ].join('\n'),
      comparisonTable: {
        headers: ['Electrical Term', 'Water Pipe Equivalent', 'What It Means in Plain English'],
        rows: [
          ['Voltage (Volts)', 'Water pressure / pump height', 'How hard electrons are being pushed'],
          ['Current (Amps)', 'Gallons per minute flowing', 'How many electrons pass a point each second'],
          ['Closed Circuit', 'Unbroken loop of pipe', 'A complete round-trip track with no air gaps'],
        ],
      },
      realWorldImageIdeas: [
        {
          title: 'Inside a Transparent Flashlight Cutaway',
          searchPhrase: 'flashlight cutaway diagram battery switch bulb path',
          whatToLookFor: 'Trace the metal spring at the bottom all the way along the side strip to the bulb base.',
        },
        {
          title: 'Water Pressure vs. Electricity Infographic',
          searchPhrase: 'voltage current resistance water tank pipe analogy diagram',
          whatToLookFor: 'Notice how tank height controls speed while pipe width controls how much water escapes.',
        },
      ],
    },
    mediaShelf: {
      youtubeQueries: [
        {
          id: 'elec-yt-1',
          searchPhrase: 'how electricity actually works water analogy animation',
          whyItHelps: 'Seeing animated electrons nudge forward together locks in why lights turn on instantaneously.',
          bestMomentToWatch: 'Watch the battery-pump comparison in the first 3 minutes.',
          savedUrl: '',
        },
        {
          id: 'elec-yt-2',
          searchPhrase: 'simple circuit battery switch bulb slow motion explanation',
          whyItHelps: 'Connects abstract diagrams to real copper wires, alligator clips, and glowing filaments.',
          bestMomentToWatch: 'Pay attention when the presenter breaks just one wire anywhere in the loop.',
          savedUrl: '',
        },
      ],
      readingTopics: [
        {
          id: 'elec-read-1',
          topicTitle: 'Why Birds Do Not Get Shocked on Power Lines',
          searchKeywords: 'why birds on power lines dont get shocked potential difference',
          whyItHelps: 'Tests your understanding of voltage difference and why a single touch without a return path is harmless.',
          savedUrl: '',
        },
        {
          id: 'elec-read-2',
          topicTitle: 'How Alessandro Volta Invented the First Battery',
          searchKeywords: 'voltaic pile history simple explanation zinc copper',
          whyItHelps: 'Shows how stacking simple kitchen-style metals and saltwater pads created steady voltage.',
          savedUrl: '',
        },
      ],
      customLinks: [],
    },
    challenge: {
      challengeType: 'Real-World Scenario',
      title: 'The Mystery of the Dead String Lights',
      prompt:
        'You plug in a strand of older holiday lights, and the entire string stays dark—even though only ONE tiny bulb near the middle has a snapped filament inside. Using the "lazy river loop" analogy, explain why all 50 bulbs went dark at once, and describe what happens the moment you pop a working replacement bulb into that one empty socket.',
      starterHint:
        'Think about what happens to every inner tube in a circular river if even one small bridge gate slams shut.',
      sampleStrongAnswer:
        'Older light strings are wired in one single loop, so the filament inside each bulb is part of the track. When one filament snaps, it creates an air gap—breaking the circle so electrons stop moving everywhere at once. Putting a working bulb back bridges the gap, restoring the closed loop so all 50 bulbs light up together.',
    },
    studyToolkit: {
      pinnedTakeaways: [
        {
          id: 'elec-pin-1',
          text: 'Wires are already packed with electrons; a battery only supplies the push (voltage).',
          isPinned: true,
        },
        {
          id: 'elec-pin-2',
          text: 'Electricity needs an unbroken round-trip loop—break the path anywhere and everything stops.',
          isPinned: true,
        },
        {
          id: 'elec-pin-3',
          text: 'Voltage is electrical pressure, like the height of a water tower pushing water down a pipe.',
          isPinned: true,
        },
      ],
      highlightedSentences: [
        {
          id: 'elec-hl-1',
          text: 'Light appears instantly because all the electrons in the wire nudge forward together like marbles in a full tube.',
          sourceLabel: 'Core Lesson · Block 1',
        },
        {
          id: 'elec-hl-2',
          text: 'Every power cord carries two lanes side by side: one heading out to do work, and one returning home.',
          sourceLabel: 'Core Lesson · Block 3',
        },
      ],
      notepadSummary:
        'Session 1 — How Electricity Works (Step 1):\n• Voltage = push/pressure; Current = flow rate.\n• Electrons live in copper wires already; batteries act as pumps.\n• Question for next time: What slows electrons down inside thin bulb filaments (Resistance)?',
      nextLessonIdeas: [
        {
          title: 'Step 2: Flow & Narrow Pipes (Current & Resistance)',
          reason: 'Discover why thin toaster wires glow bright orange while thick power cords stay cool.',
          targetStepIndex: 1,
        },
        {
          title: 'Series vs. Parallel Circuits',
          reason: 'Learn why modern home outlets keep working even when you unplug your lamp.',
        },
        {
          title: 'Build a Lemon Battery at Home',
          reason: 'A fun 10-minute kitchen experiment using zinc nails and copper coins.',
        },
      ],
    },
    stepBundles: {
      1: {
        coreLesson: {
          stepTitle: 'Flow & Narrow Pipes (Current & Resistance)',
          styleLabel: 'Taught through Step-by-Step Analogies',
          openingHook:
            'If voltage is how hard the pump pushes, what keeps a battery from dumping all its energy in one giant flash? Meet Resistance—the narrow straw that turns chaotic rushing water into steady, controllable work.',
          blocks: [
            {
              heading: '1. Current is the crowd passing through the turnstile',
              narrative:
                'Measured in Amps, current counts how many electrons actually pass a single spot every second. A thick subway tunnel lets thousands of commuters stroll through comfortably, while a narrow turnstile creates a bottleneck.',
              keyExample:
                'Your phone charger cord carries gentle current (~2 Amps), whereas an electric oven pulls heavy current (~40 Amps) through much thicker copper cables.',
              quickCheckQuestion:
                'Why would a thin phone cable overheat if you tried to run an electric oven through it?',
            },
            {
              heading: '2. Resistance is electrical friction',
              narrative:
                'Inside materials like tungsten or nichrome, electrons bump into tightly packed atoms as they squeeze through. Those tiny bumps create heat—and if the wire gets hot enough, it glows like a toaster coil or incandescent bulb.',
              keyExample:
                'Copper has super-low resistance (a wide smooth highway), while rubber has gigantic resistance (a brick wall) that keeps electricity safely inside the cord.',
              quickCheckQuestion:
                'Why are plug prongs made of metal while the handle you grip is thick plastic?',
            },
          ],
          takeawayBridge:
            'Let us compare conductors, resistors, and insulators side by side in the Visual Lab.',
        },
        visualLab: {
          title: 'How Pipe Width Controls Flow (Ohm’s Balance)',
          diagramKind: 'comparison',
          caption: 'Select each element to see how Voltage, Resistance, and Current trade off.',
          nodes: [
            {
              id: 'copper',
              label: 'Thick Copper Wire',
              role: 'Low Resistance Highway',
              detail: 'Wide, smooth path lets electrons glide easily without warming up.',
              metricOrValue: '~0.01 Ω',
            },
            {
              id: 'filament',
              label: 'Toaster / Bulb Coil',
              role: 'Intentional Bottleneck',
              detail: 'Narrow alloy wire forces electrons to rub past atoms, releasing useful heat and light.',
              metricOrValue: '10–200 Ω',
            },
            {
              id: 'dimmer',
              label: 'Dimmer Dial',
              role: 'Adjustable Valve',
              detail: 'Turning the knob down squeezes the flow so less current reaches the lamp.',
              metricOrValue: 'Variable Ω',
            },
            {
              id: 'rubber',
              label: 'Rubber Jacket',
              role: 'Safety Barrier (Insulator)',
              detail: 'Locks electrons tightly to their atoms so current cannot leak into your hand.',
              metricOrValue: 'Billions Ω',
            },
          ],
          asciiDiagram: [
            '  [High Voltage] + [Wide Wire]    ===> FAST FLOW (High Current)',
            '  [High Voltage] + [Narrow Coil]  ===> SQUEEZED FLOW (Heat & Glow)',
            '  [High Voltage] + [Rubber Wall]  ===> ZERO FLOW (Protected)',
          ].join('\n'),
          comparisonTable: {
            headers: ['Material Role', 'Pipe Analogy', 'Everyday Example'],
            rows: [
              ['Conductor (Copper)', 'Wide smooth firehose', 'Extension cord inside wire'],
              ['Resistor (Nichrome)', 'Pinched drinking straw', 'Toaster heating element'],
              ['Insulator (Rubber)', 'Solid concrete plug', 'Outer plastic cord coating'],
            ],
          },
          realWorldImageIdeas: [
            {
              title: 'Inside a Household Toaster Heating Element',
              searchPhrase: 'toaster nichrome wire glowing close up mica sheet',
              whatToLookFor: 'Notice how thin ribbon wire winds back and forth to create controlled resistance heat.',
            },
          ],
        },
        challenge: {
          challengeType: 'Explain to a 10-Year-Old',
          title: 'Why Do Toaster Wires Glow When the Cord Stays Cool?',
          prompt:
            'A curious 10-year-old touches the outside of a toaster plug cord (cool) and peeks inside the toaster slot (bright glowing orange coils) and asks: "If the same electricity goes through both, why does only the inside get red-hot?" Explain it in 2–3 clear, jargon-free sentences.',
          starterHint: 'Compare a wide open highway to a crowded, narrow cobblestone alley.',
          sampleStrongAnswer:
            'The power cord uses thick copper wire, which is like a wide open highway where electricity glides easily without bumping into anything. Inside the toaster, the electricity gets squeezed into super-thin metal coils—like thousands of people trying to squeeze through a tiny doorway—and all that bumping creates heat and bright orange light.',
        },
      },
    },
  },
  {
    id: 'curated-rome',
    topic: 'Ancient Rome',
    learningStyle: 'Storytelling',
    startingLevel: 'Casual Explorer',
    savedNotesInput: '',
    createdAt: '2026-12-01T07:30:00.000Z',
    updatedAt: '2026-12-01T07:30:00.000Z',
    coverImage: '/src/assets/images/topic_ancient_rome_1796144856784.jpg',
    isCurated: true,
    welcome: {
      greeting:
        'Salve, explorer! Step back two thousand years into a dusty hilltop village by the Tiber River that somehow grew into an engineering superpower stretching from rainy Scotland to the sands of Egypt.',
      savedNotesRecap:
        'Starting fresh at Casual Explorer depth—we will skip memorizing endless emperor dates and focus on the human stories, clever engineering, and political drama that made Rome tick.',
      activeStepIndex: 0,
      roadmap: [
        {
          stepNumber: 1,
          title: 'From Mud Huts to a Fierce Republic',
          summary: 'Why Romans hated kings and invented a shared-power government.',
          estimatedMinutes: 7,
        },
        {
          stepNumber: 2,
          title: 'Concrete, Roads & Aqueducts',
          summary: 'How gravity-fed water and volcanic ash cement kept cities alive.',
          estimatedMinutes: 8,
        },
        {
          stepNumber: 3,
          title: 'Julius Caesar & The Republic’s Breaking Point',
          summary: 'When conquering generals grew richer and more loyal to soldiers than the Senate.',
          estimatedMinutes: 7,
        },
        {
          stepNumber: 4,
          title: 'Daily Life in the Imperial City',
          summary: 'Apartment blocks, street food bars, public baths, and chariot rivalries.',
          estimatedMinutes: 6,
        },
      ],
    },
    coreLesson: {
      stepTitle: 'From Mud Huts to a Fierce Republic',
      styleLabel: 'Taught through Storytelling',
      openingHook:
        'Picture Rome around 509 BCE: not marble temples yet, just wooden roofs, muddy cattle markets, and angry citizens tossing out their last tyrannical king. Swearing "never again one ruler for life," they sketched a government built entirely around mutual suspicion.',
      blocks: [
        {
          heading: '1. Two leaders, one year, and the power to say "No"',
          narrative:
            'Instead of crowning a new king, Rome elected TWO chief leaders (consuls) every single year. Each consul held the exact same authority—and either one could instantly freeze the other’s plan by shouting "Veto!" ("I forbid!").',
          keyExample:
            'Imagine two co-captains running a ship where neither can steer without the other agreeing, and both get replaced after twelve months so nobody gets comfortable on a throne.',
          quickCheckQuestion:
            'What big problem could happen if Rome faced an urgent military emergency and the two consuls disagreed?',
        },
        {
          heading: '2. Turning defeated rivals into tax-paying neighbors',
          narrative:
            'Most ancient cities crushed defeated neighbors and enslaved everyone. Rome made a shrewd bargain instead: keep your local traditions and leaders, supply soldiers when Rome marches, and in return you gain Roman roads, trade protection, and a path toward full citizenship.',
          keyExample:
            'Even after Hannibal demolished Roman armies in Italy, most Italian towns refused to abandon Rome—their shared deal was stronger than fear.',
          quickCheckQuestion:
            'Why did offering partial citizenship turn yesterday’s enemies into tomorrow’s loyal allies?',
        },
        {
          heading: '3. The Senate: Rome’s unofficial memory bank',
          narrative:
            'While consuls came and went every year, the Senate—a council of wealthy former officials who served for life—held the long-term memory, treasury purse strings, and diplomatic prestige.',
          keyExample:
            'Technically the Senate only gave "advice," yet almost no elected consul dared ignore 300 seasoned politicians who controlled next year’s funding.',
          quickCheckQuestion:
            'Which group held more real long-term influence: one-year consuls or lifetime senators?',
        },
      ],
      takeawayBridge:
        'Let us map out how Rome’s checks and balances worked—and compare the Republic with what came later.',
    },
    visualLab: {
      title: 'The Roman Republic Balance of Power',
      diagramKind: 'timeline',
      caption: 'Click any civic pillar to explore how power circulated in Republican Rome.',
      nodes: [
        {
          id: 'assemblies',
          label: 'Citizen Assemblies',
          role: 'The Voters',
          detail: 'Male Roman citizens gathered in open spaces to vote on laws, declare war, and elect officials.',
          metricOrValue: 'Direct Votes',
        },
        {
          id: 'consuls',
          label: 'Two Consuls',
          role: '1-Year Executives',
          detail: 'Commanded armies and chaired meetings; could veto each other and faced prosecution after leaving office.',
          metricOrValue: '12-Month Term',
        },
        {
          id: 'tribunes',
          label: 'Plebeian Tribunes',
          role: 'People’s Defenders',
          detail: 'Represented everyday working families; their home doors stayed unlocked day and night to shelter citizens.',
          metricOrValue: 'Veto Shield',
        },
        {
          id: 'senate',
          label: 'The Senate',
          role: 'Treasury & Foreign Policy',
          detail: 'Debated treaties, assigned army budgets, and shaped public opinion across generations.',
          metricOrValue: '300+ Elders',
        },
      ],
      asciiDiagram: [
        '  [ 509 BCE: Kings Expelled ] --> [ Two Consuls (1 Yr) + Senate Advice ]',
        '                                            |',
        '  [ Everyday Citizens Strike (494 BCE) ] ---+--> [ Plebeian Tribunes Added ]',
        '                                            |',
        '  [ 264-146 BCE: Mediterranean Expansion ] -+--> [ Wealth Strains Republic ]',
      ].join('\n'),
      comparisonTable: {
        headers: ['Feature', 'Early Republic (509–133 BCE)', 'Later Empire (After 27 BCE)'],
        rows: [
          ['Top Authority', 'Two 1-year Consuls + Senate', 'Single lifelong Emperor (Princeps)'],
          ['Check on Abuse', 'Mutual Veto & short terms', 'Imperial advisors & army loyalty'],
          ['Size of Territory', 'Central Italy to Mediterranean', 'Britain to Mesopotamia (~50M people)'],
        ],
      },
      realWorldImageIdeas: [
        {
          title: 'The Roman Forum Reconstruction',
          searchPhrase: 'ancient roman forum reconstruction rostra senate house curia',
          whatToLookFor: 'Find the Curia (Senate House) right beside the open speaker platform where crowds shouted back.',
        },
        {
          title: 'Roman Republic Expansion Map',
          searchPhrase: 'roman republic expansion map 500 bce to 44 bce',
          whatToLookFor: 'Notice how fast territory jumped after Rome defeated Carthage across the Mediterranean.',
        },
      ],
    },
    mediaShelf: {
      youtubeQueries: [
        {
          id: 'rome-yt-1',
          searchPhrase: 'roman republic government structure explained animated',
          whyItHelps: 'Visualizes how consuls, tribunes, and assemblies balanced one another during tense debates.',
          bestMomentToWatch: 'Look closely at how Plebeian Tribunes earned their veto power by going on strike.',
          savedUrl: '',
        },
        {
          id: 'rome-yt-2',
          searchPhrase: 'a day in the life of an ancient roman citizen',
          whyItHelps: 'Brings marble ruins to life with bustling street bakeries, public baths, and noisy apartment blocks.',
          bestMomentToWatch: 'Notice the fast-food counters (thermopolia) built right into street corners.',
          savedUrl: '',
        },
      ],
      readingTopics: [
        {
          id: 'rome-read-1',
          topicTitle: 'The Struggle of the Orders: Rome’s First General Strike',
          searchKeywords: 'secessio plebis ancient rome struggle of the orders summary',
          whyItHelps: 'Shows how ordinary Roman workers walked out of the city to win written laws and protections.',
          savedUrl: '',
        },
        {
          id: 'rome-read-2',
          topicTitle: 'Why Roman Concrete Outlasts Modern Steel-Reinforced Concrete',
          searchKeywords: 'ancient roman marine concrete volcanic ash self healing',
          whyItHelps: 'Previews Step 2 by uncovering the volcanic ingredient that still holds up harbors 2,000 years later.',
          savedUrl: '',
        },
      ],
      customLinks: [],
    },
    challenge: {
      challengeType: 'Spot the Mistake',
      title: 'Spot the Flaw in This Roman Dinner Story',
      prompt:
        'A movie script says: "In 250 BCE, King Marcus of Rome ordered his private royal guard to arrest any senator who dared veto his ten-year budget plan for the Colosseum." Spot at least TWO historical mistakes packed into that single sentence and explain what would have actually happened in Republican Rome.',
      starterHint:
        'Check the title "King", the length of the leader’s term, and whether the Colosseum existed in 250 BCE!',
      sampleStrongAnswer:
        'First, Rome had expelled its kings in 509 BCE—in 250 BCE it was a Republic led by two 1-year consuls, not a "King Marcus" with a ten-year budget. Second, a consul could not simply arrest a senator for a veto, nor was there a Colosseum yet (the Colosseum was built over 300 years later during the Empire in 80 CE).',
    },
    studyToolkit: {
      pinnedTakeaways: [
        {
          id: 'rome-pin-1',
          text: 'The Roman Republic was designed around fear of one-man rule: two consuls, 1-year terms, and mutual veto power.',
          isPinned: true,
        },
        {
          id: 'rome-pin-2',
          text: 'Rome expanded durably by turning conquered cities into partners with local autonomy and paths to citizenship.',
          isPinned: true,
        },
        {
          id: 'rome-pin-3',
          text: 'The Senate technically only gave advice, yet controlled the treasury and long-term diplomacy.',
          isPinned: true,
        },
      ],
      highlightedSentences: [
        {
          id: 'rome-hl-1',
          text: 'Swearing "never again one ruler for life," Romans sketched a government built entirely around mutual suspicion.',
          sourceLabel: 'Core Lesson · Opening Hook',
        },
        {
          id: 'rome-hl-2',
          text: 'Offering partial citizenship turned yesterday’s enemies into tomorrow’s loyal allies.',
          sourceLabel: 'Core Lesson · Block 2',
        },
      ],
      notepadSummary:
        'Session 1 — Ancient Rome (Step 1: The Republic):\n• Consuls = 2 leaders, 1 year each, mutual veto.\n• Plebeian Tribunes protected everyday citizens.\n• Next visit: Dive into Step 2 — how Roman aqueducts moved water miles without electric pumps!',
      nextLessonIdeas: [
        {
          title: 'Step 2: Concrete, Roads & Aqueducts',
          reason: 'See how Roman engineers bent gravity to feed fountains and baths across mountains.',
          targetStepIndex: 1,
        },
        {
          title: 'Hannibal vs. Scipio: The Punic Wars',
          reason: 'How a 20-year clash with Carthage turned Rome from an Italian town into a superpower.',
        },
        {
          title: 'Street Food & Apartments in Pompeii',
          reason: 'Explore preserved kitchens, graffiti, and bakeries frozen in time.',
        },
      ],
    },
    stepBundles: {
      1: {
        coreLesson: {
          stepTitle: 'Concrete, Roads & Aqueducts',
          styleLabel: 'Taught through Storytelling',
          openingHook:
            'Imagine trying to supply fresh drinking water to one million thirsty people every day—with zero electric pumps and zero cast-iron pipes. Roman engineers solved it using nothing more than gentle math, stone arches, and gravity.',
          blocks: [
            {
              heading: '1. Gravity was their secret engine',
              narrative:
                'Roman surveyors used a wooden frame called a chorobates—basically a giant carpenter’s water level—to slope stone channels downward by just a few inches per hundred yards over thirty miles of hills.',
              keyExample:
                'If the slope was too steep, rushing water tore the stone walls apart; if too flat, mud settled and clogged the trough.',
              quickCheckQuestion:
                'Why did Romans build towering arched bridges across valleys instead of running pipes straight down and back up?',
            },
            {
              heading: '2. Volcanic ash that cured underwater',
              narrative:
                'By mixing lime with volcanic dust from Mount Vesuvius (pozzolana), Romans invented waterproof concrete that actually grew stronger when soaked by ocean waves.',
              keyExample:
                'The Pantheon’s 142-foot unreinforced concrete dome still stands intact nearly 1,900 years after workers poured it.',
              quickCheckQuestion:
                'How did lightweight pumice stones mixed into the top of the dome keep the Pantheon from collapsing under its own weight?',
            },
          ],
          takeawayBridge:
            'Let us trace an aqueduct from mountain spring to city fountain in the Visual Lab.',
        },
        visualLab: {
          title: 'How a Roman Aqueduct Moves Water Without Pumps',
          diagramKind: 'flowchart',
          caption: 'Follow the steady downward slope from mountain spring to neighborhood fountain.',
          nodes: [
            {
              id: 'spring',
              label: 'Mountain Spring',
              role: 'High Elevation Source',
              detail: 'Clean water tapped above city height so gravity powers the entire journey.',
              metricOrValue: '+300 m height',
            },
            {
              id: 'tunnel',
              label: 'Underground Conduit',
              role: 'Hidden Channel',
              detail: 'Most of an aqueduct actually ran underground to stay cool, clean, and safe from enemies.',
              metricOrValue: '~80% buried',
            },
            {
              id: 'arches',
              label: 'Stone Arcade Bridge',
              role: 'Valley Crossing',
              detail: 'Multi-tier arches kept the gentle downward slope steady across deep river valleys.',
              metricOrValue: '1–2 cm drop / 100 m',
            },
            {
              id: 'castellum',
              label: 'City Distribution Tank',
              role: 'Priority Splitter',
              detail: 'Divided water into three outlets: public fountains first, baths second, private villas last.',
              metricOrValue: '24/7 Continuous Flow',
            },
          ],
          asciiDiagram: [
            '  [Mountain Spring] ~~~>',
            '       [Buried Stone Channel] ~~~>',
            '            [Valley Arch Bridge] ~~~>',
            '                 [City Tank] ---> Fountains / Baths / Homes',
          ].join('\n'),
          comparisonTable: {
            headers: ['Engineering Feat', 'Key Trick Used', 'Why It Lasted'],
            rows: [
              ['Aqueducts', 'Consistent tiny gravity slope', 'Continuous maintenance & stone arches'],
              ['Pantheon Dome', 'Heavy stone at base, light pumice at top', 'Single poured concrete shell'],
              ['Roman Roads', 'Layered gravel, sand & cambered stones', 'Rainwater drained off immediately'],
            ],
          },
          realWorldImageIdeas: [
            {
              title: 'Pont du Gard Aqueduct in France',
              searchPhrase: 'pont du gard cross section water channel top tier',
              whatToLookFor: 'Look at the top covered trough where water actually flowed—only a tiny fraction of the bridge’s height.',
            },
          ],
        },
        challenge: {
          challengeType: 'Fill-in-the-Story Puzzle',
          title: 'Design the City Distribution Tank',
          prompt:
            'During a summer drought, water levels drop inside the city’s final distribution tank (the castellum). Roman engineers placed three exit pipes at DIFFERENT heights inside the tank: one at the very bottom, one in the middle, and one near the top. Which pipe would you assign to (A) Public Street Fountains, (B) Public Baths, and (C) Wealthy Private Villas—and why?',
          starterHint:
            'Whichever pipe sits lowest inside the tank keeps receiving water even when water levels fall low!',
          sampleStrongAnswer:
            'Put Public Street Fountains at the bottom so every family still gets drinking water during a drought. Put Public Baths in the middle, and place Private Villas near the top so luxury gardens are the first to shut off when water gets scarce.',
        },
      },
    },
  },
  {
    id: 'curated-budgeting',
    topic: 'Personal Budgeting',
    learningStyle: 'Visual Diagrams',
    startingLevel: 'Total Beginner',
    savedNotesInput: '',
    createdAt: '2026-12-01T07:00:00.000Z',
    updatedAt: '2026-12-01T07:00:00.000Z',
    coverImage: '/src/assets/images/topic_personal_budgeting_1796144856246.jpg',
    isCurated: true,
    welcome: {
      greeting:
        'Welcome! Personal budgeting is not about feeling guilty every time you buy a coffee—it is simply giving every dollar a clear job before the month begins so you stay calm and in charge.',
      savedNotesRecap:
        'No previous notes pasted in yet, so we are starting from square one with clear, visual buckets anyone can set up in fifteen minutes.',
      activeStepIndex: 0,
      roadmap: [
        {
          stepNumber: 1,
          title: 'The Three-Bucket Map (Needs, Wants, Future)',
          summary: 'A visual starting blueprint that replaces confusing 30-line spreadsheets.',
          estimatedMinutes: 6,
        },
        {
          stepNumber: 2,
          title: 'Fixed Bills vs. Flexible Spending',
          summary: 'Separating predictable rent/utilities from surprise weekly expenses.',
          estimatedMinutes: 6,
        },
        {
          stepNumber: 3,
          title: 'Building a Calm Emergency Cushion',
          summary: 'How one small starter buffer stops flat tires from becoming credit card debt.',
          estimatedMinutes: 7,
        },
        {
          stepNumber: 4,
          title: 'The 10-Minute Sunday Money Check-In',
          summary: 'A friendly weekly rhythm that keeps your plan effortless all year.',
          estimatedMinutes: 5,
        },
      ],
    },
    coreLesson: {
      stepTitle: 'The Three-Bucket Map (Needs, Wants, Future)',
      styleLabel: 'Taught through Visual Diagrams',
      openingHook:
        'Most people quit budgeting in week two because they open a blank spreadsheet with forty tiny categories like "Paper Towels" and "Haircuts." Instead, picture your take-home paycheck pouring straight into just three wide buckets.',
      blocks: [
        {
          heading: '1. Always start with Net (Take-Home) Pay',
          narrative:
            'Your real budget starts with what actually lands in your bank account after taxes and payroll deductions—not the headline salary number on a job offer.',
          keyExample:
            'If your paycheck deposits $3,000 a month after taxes, that $3,000 is the exact size of your pie.',
          quickCheckQuestion:
            'Why does budgeting from your gross (before-tax) salary almost always cause overspending?',
        },
        {
          heading: '2. Bucket One (~50%): Essentials You Cannot Skip',
          narrative:
            'Housing, basic groceries, utilities, transportation to work, minimum debt payments, and health insurance sit here. Think of this bucket as keeping the lights on and a roof overhead.',
          keyExample:
            'On a $3,000 monthly paycheck, aiming near $1,500 for essentials leaves healthy breathing room—and if rent pushes this bucket to 60%, you immediately see why.',
          quickCheckQuestion:
            'Is a streaming subscription a Need or a Want? Why does honest labeling help?',
        },
        {
          heading: '3. Bucket Two (~30%) Guilt-Free Fun & Bucket Three (~20%) Future You',
          narrative:
            'Bucket Two covers dining out, hobbies, gifts, and weekend trips—money you are explicitly allowed to enjoy without guilt. Bucket Three pays "Future You" through emergency savings, extra debt payoff, or retirement.',
          keyExample:
            'Automating $600 (20%) into savings on payday means you do not have to rely on willpower at the end of the month.',
          quickCheckQuestion:
            'Why does paying "Future You" first on payday work better than saving whatever is left over?',
        },
      ],
      takeawayBridge:
        'Let us inspect the exact flow of a $3,000 paycheck across the three buckets in the Visual Lab.',
    },
    visualLab: {
      title: 'Paycheck Waterfall: The 50 / 30 / 20 Map',
      diagramKind: 'flowchart',
      caption: 'Click any bucket below to inspect what belongs inside and how to adjust it.',
      nodes: [
        {
          id: 'paycheck',
          label: 'Take-Home Paycheck',
          role: 'Starting Pool (100%)',
          detail: 'After-tax income deposited into your main checking hub.',
          metricOrValue: '$3,000 / mo',
        },
        {
          id: 'needs',
          label: 'Essentials Bucket',
          role: 'Needs (~50%)',
          detail: 'Rent/mortgage, groceries, electricity, transit, insurance, minimum loan payments.',
          metricOrValue: '$1,500 / mo',
        },
        {
          id: 'wants',
          label: 'Lifestyle Bucket',
          role: 'Wants (~30%)',
          detail: 'Restaurants, hobbies, streaming, travel, birthday gifts—guilt-free spending.',
          metricOrValue: '$900 / mo',
        },
        {
          id: 'future',
          label: 'Future You Bucket',
          role: 'Savings & Goals (~20%)',
          detail: 'Emergency fund, high-interest debt payoff, and long-term investing.',
          metricOrValue: '$600 / mo',
        },
      ],
      asciiDiagram: [
        '                  [ TAKE-HOME PAY: $3,000 ]',
        '                   /          |          \\',
        '                  v           v           v',
        '       [ 50% NEEDS ]    [ 30% WANTS ]   [ 20% FUTURE ]',
        '         ($1,500)          ($900)          ($600)',
        '     Rent, Food, Bills   Fun & Dining   Savings & Debt',
      ].join('\n'),
      comparisonTable: {
        headers: ['Bucket', 'Target Share', 'What Belongs Here'],
        rows: [
          ['Needs (Essentials)', '~50% (flexible guideline)', 'Housing, groceries, utilities, transit, minimums'],
          ['Wants (Lifestyle)', '~30%', 'Dining out, subscriptions, travel, hobbies'],
          ['Future You (Savings)', '~20%', 'Emergency buffer, extra debt payoff, investments'],
        ],
      },
      realWorldImageIdeas: [
        {
          title: '50/30/20 Paycheck Pie vs. Cash Flow Visual',
          searchPhrase: '50 30 20 budget rule visual flowchart paycheck',
          whatToLookFor: 'Look for diagrams that route savings out automatically before weekly spending begins.',
        },
      ],
    },
    mediaShelf: {
      youtubeQueries: [
        {
          id: 'bud-yt-1',
          searchPhrase: '50 30 20 budget rule visual explanation for beginners',
          whyItHelps: 'Walks through real monthly numbers step by step and shows how high-rent cities adapt the ratios.',
          bestMomentToWatch: 'Watch how to adjust to 60/20/20 if housing costs are higher where you live.',
          savedUrl: '',
        },
        {
          id: 'bud-yt-2',
          searchPhrase: 'pay yourself first automated bank accounts setup',
          whyItHelps: 'Demonstrates how two separate accounts keep your fun money from accidentally eating bill money.',
          bestMomentToWatch: 'Notice the automatic payday transfer trick.',
          savedUrl: '',
        },
      ],
      readingTopics: [
        {
          id: 'bud-read-1',
          topicTitle: 'Sinking Funds: Taming Irregular Bills Like Car Repairs',
          searchKeywords: 'what is a sinking fund personal finance examples',
          whyItHelps: 'Stops annual bills like car registration or holiday gifts from feeling like "unexpected emergencies."',
          savedUrl: '',
        },
        {
          id: 'bud-read-2',
          topicTitle: 'Zero-Based Budgeting vs. 50/30/20 Comparison',
          searchKeywords: 'zero based budget vs 50 30 20 which is better',
          whyItHelps: 'Helps you pick whether broad buckets or exact dollar assignments fit your personality best.',
          savedUrl: '',
        },
      ],
      customLinks: [],
    },
    challenge: {
      challengeType: 'Real-World Scenario',
      title: 'Fix Sam’s Overstuffed Month',
      prompt:
        'Sam brings home $2,800 per month. Right now Sam spends $1,700 on rent, groceries, and utilities, $950 on dining out, concert tickets, and subscriptions, and saves only $150 (usually $0 if an extra expense pops up). Using the 3-bucket map, give Sam two practical, kindness-first adjustments to reach at least $400/month in the Future You bucket without cutting out all fun.',
      starterHint:
        'Compare Sam’s current split (61% Needs / 34% Wants / 5% Savings) and spot where $250 can gently shift.',
      sampleStrongAnswer:
        'Sam’s essentials are slightly above 50% (around 61%), which is common with higher rent, so the fastest win is trimming $250 from the $950 Wants bucket—maybe swapping two restaurant dinners for cooking with friends and pausing unused subscriptions. Automating $400 into savings right on payday still leaves $700/month for guilt-free fun!',
    },
    studyToolkit: {
      pinnedTakeaways: [
        {
          id: 'bud-pin-1',
          text: 'Always build your budget from actual take-home (net) pay, never pre-tax salary.',
          isPinned: true,
        },
        {
          id: 'bud-pin-2',
          text: 'Three clear buckets (Needs, Wants, Future You) beat a 40-category spreadsheet every time.',
          isPinned: true,
        },
        {
          id: 'bud-pin-3',
          text: 'Pay Future You automatically on payday instead of waiting to see what is left over.',
          isPinned: true,
        },
      ],
      highlightedSentences: [
        {
          id: 'bud-hl-1',
          text: 'Budgeting is simply giving every dollar a clear job before the month begins so you stay calm and in charge.',
          sourceLabel: 'Classroom Welcome',
        },
        {
          id: 'bud-hl-2',
          text: 'Bucket Two is money you are explicitly allowed to enjoy without guilt.',
          sourceLabel: 'Core Lesson · Block 3',
        },
      ],
      notepadSummary:
        'Session 1 — Personal Budgeting (The 3-Bucket Map):\n• Take-home pay = 100% starting pie.\n• Target baseline: ~50% Needs / ~30% Wants / ~20% Future You.\n• Action step to test: Check last month’s bank statement and label each charge N, W, or F.',
      nextLessonIdeas: [
        {
          title: 'Step 2: Fixed Bills vs. Flexible Spending',
          reason: 'Learn how to separate predictable bills from weekly groceries so your balance never surprises you.',
          targetStepIndex: 1,
        },
        {
          title: 'How Sinking Funds Work',
          reason: 'Save small monthly slices for car tires, gifts, and annual renewals.',
        },
        {
          title: 'High-Yield Savings Accounts Explained',
          reason: 'Make sure your emergency cushion actually earns solid interest.',
        },
      ],
    },
  },
];
