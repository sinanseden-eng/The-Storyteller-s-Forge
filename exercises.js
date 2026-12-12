const tenseRoles = [
  { name: "Past simple", role: "Main event or sequence", form: "regular -ed form or irregular past form" },
  { name: "Past continuous", role: "Background in progress", form: "was/were + verb-ing" },
  { name: "Past perfect simple", role: "Earlier completed action or state", form: "had + past participle" },
  { name: "Past perfect continuous", role: "Activity continuing up to a past moment", form: "had been + verb-ing" },
];

const lighthouse = [
  {
    title: "The lantern",
    alt: "Mina unlocks a wooden door beside the lighthouse stairs.",
    story: "Mina **unlocked** the lighthouse door, **climbed** the spiral stairs and **lit** the old lantern.",
    question: "In what order did Mina do these three things?",
    answer: "She unlocked the door, climbed the stairs and lit the lantern. These completed actions move the story forward one step at a time.",
  },
  {
    title: "The storm",
    alt: "Mina looks out at a stormy sea as lightning strikes.",
    story: "She **was watching** the stormy sea when a flash of lightning **shook** the tower.",
    question: "Which action was already in progress when the tower shook?",
    answer: "Mina was watching the sea. The past continuous sets the scene. The past simple shows the sudden event.",
  },
  {
    title: "The floorboard",
    alt: "Mina kneels beside a loose floorboard and holds a compass.",
    story: "The shaking loosened a floorboard. An old captain **had hidden** a golden compass beneath it, and now Mina **held** it in her hands.",
    question: "Which happened first, the captain hiding the compass or Mina holding it?",
    answer: "The captain hid it first. The past perfect simple takes us back to a completed action before Mina’s discovery.",
  },
  {
    title: "The long search",
    alt: "Mina studies the compass in the lighthouse in daylight.",
    story: "Mina **had been searching** for her grandfather’s compass for years when the storm finally **revealed** it.",
    question: "What had been going on for years before this discovery?",
    answer: "Mina had been searching for the compass. The past perfect continuous shows how long the search had been going on up to the discovery.",
  },
];

const timelines = [
  { title: "The Wolf", sentences: [
    [0, "I **knocked** loudly on the straw door, then **waited** for an answer."],
    [1, "I **was knocking** on the door when the pig screamed."],
    [2, "I **had knocked** three times before the pig opened the door."],
    [3, "I **had been knocking** for ten minutes when my knuckles began to hurt."],
  ] },
  { title: "Cinderella", sentences: [
    [1, "She **was scrubbing** the floor when the door flew open."],
    [3, "She **had been scrubbing** for hours when the clock struck noon."],
    [0, "She **scrubbed** the floor and then **cleaned** the windows."],
    [2, "She **had scrubbed** the entire floor by the time her stepmother woke up."],
  ] },
  { title: "Aladdin", sentences: [
    [2, "He **had rubbed** all the dirt off the lamp by the time the genie appeared."],
    [0, "He **rubbed** the side of the lamp and a genie **floated** out."],
    [3, "He **had been rubbing** at the mark for a minute when it began to glow."],
    [1, "He **was rubbing** the lamp when the cave began to shake."],
  ] },
  { title: "The clockmaker", sentences: [
    [3, "The clockmaker **had been repairing** the tower clock all morning when the mayor arrived."],
    [2, "She **had repaired** all three broken clocks by the time the shop opened."],
    [1, "She **was repairing** a tiny clock when the shop lights went out."],
    [0, "She **repaired** a clock, **wound** it and **set** it on the shelf."],
  ] },
  { title: "The river ferry", sentences: [
    [1, "The ferryman **was tying** a rope to the post when the bell rang."],
    [2, "He **had tied** both boats to the post by the time the storm reached the village."],
    [0, "He **tied** the rope, **picked up** the oars and **waved** goodbye."],
    [3, "He **had been rowing** against the current for an hour when he finally reached the village."],
  ] },
  { title: "The night library", sentences: [
    [2, "The librarian **had taken** the map out of the locked drawer before the visitor arrived."],
    [3, "She **had been looking** for the missing map since sunrise when a reader spotted it."],
    [1, "She **was reading** the map when the candle went out."],
    [0, "She **folded** the map, **opened** the back door and **stepped** outside."],
  ] },
];

const tenseStories = [
  {
    title: "The Wolf’s Alibi",
    instruction: "Complete the Wolf’s testimony. The notes give you a verb and its job in the story.",
    text: "“You have it all wrong! That night, the wind **was howling** and I was just looking for shelter. I {walk · main event} up to the straw house because I {smell · earlier action} something delicious inside. While I {knock · background} politely on the door, the pig suddenly started screaming. I {not / want · past state} to scare him, but he {already / lock · earlier action} the door by the time I tried to apologise.”",
    answers: [
      ["walked"], ["had smelled", "had smelt"], ["was knocking"],
      ["didn’t want", "did not want"], ["had already locked"],
    ],
  },
  {
    title: "The footprints in the flour",
    instruction: "Use all four narrative tenses. Look for clues about timing, duration and completed results.",
    text: "At six, a bell {ring} and the baker {open} the shop. Rain {fall} outside when she noticed a trail of flour on the floor. By six, someone {take} all six loaves from the shelf. A delivery boy {wait} outside for nearly an hour when she finally spotted him. At that moment, a tiny goat {step} out from under the counter. Flour covered its coat. It {roll} in an open sack for several minutes by the time the baker came in.",
    answers: [
      ["rang"], ["opened"], ["was falling"], ["had taken"], ["had been waiting"],
      ["stepped"], ["had been rolling"],
    ],
  },
  {
    title: "A letter for the queen",
    instruction: "Complete the story. Pay attention to negatives, irregular verbs and actions that were still in progress.",
    text: "At sunset, the courier {reach} the castle gate. The guards {play} chess when she rang the bell. By then, the queen {already / leave} for the harbour, and nobody {give} the courier a new address before she set off. Her horse was tired because it {run} for hours without a break. She {not / turn} back. Just then, a fisherman {bring} her a note. He {find} it earlier that afternoon, long before he met the courier.",
    answers: [
      ["reached"], ["were playing"], ["had already left"], ["had given"], ["had been running"],
      ["didn’t turn", "did not turn"], ["brought"], ["had found"],
    ],
  },
];

const tenseRepairs = [
  ["The owl **flyed** out as soon as the cage opened.", ["flew"], "The irregular past simple of fly is flew."],
  ["The twins **was hiding** behind the curtain when the lights came on.", ["were hiding"], "Use were with a plural subject."],
  ["By noon, the giant **had ate** all five pies.", ["had eaten"], "Use the past participle eaten after had."],
  ["The drummer **had been practise** since breakfast when the teacher arrived.", ["had been practising", "had been practicing"], "Use the -ing form after had been."],
  ["The guard **didn’t heard** the bell at midnight.", ["didn’t hear", "did not hear"], "Use the base form hear after didn’t."],
  ["The mirror **were shining** when I opened the chest.", ["was shining"], "Use was with a singular subject."],
  ["The messenger **had wrote** both letters by the time we arrived.", ["had written"], "Use the past participle written after had."],
  ["She **had been stand** in the queue for an hour when the doors opened.", ["had been standing"], "Use had been standing to show duration up to that moment."],
  ["We **taked** the path through the forest and reached the tower before dark.", ["took"], "The irregular past simple of take is took."],
  ["I **had been known** the secret for years by the time she told the others.", ["had known"], "Know describes a state here. Use had known."],
];

const connectorGroups = [
  { role: "Open a story", words: ["Once upon a time", "In the beginning"], note: "Introduce the world or explain how things were at first." },
  { role: "Move time forward", words: ["Later", "After that"], note: "Move to a later point or to the next event." },
  { role: "Show events at the same time", words: ["Meanwhile"], note: "Switch to another action happening around the same time." },
  { role: "Introduce a surprise", words: ["Suddenly", "Unexpectedly"], note: "Suddenly focuses on speed. Unexpectedly focuses on surprise." },
  { role: "Explain a reason or a contrast", words: ["Because", "Although"], note: "Because gives a reason. Although introduces a surprising contrast." },
  { role: "Close the story", words: ["Finally", "Eventually"], note: "Finally can mark the last step. Eventually suggests a result after time or effort." },
];

const connectorStories = [
  {
    title: "The Troll’s Tale",
    instruction: "Use each connector once. Either surprise word can work in gaps 1 and 3, as long as you use both.",
    bank: ["Finally", "Suddenly", "Unexpectedly", "After that"],
    text: "**In the beginning**, I was just a lonely troll living under a peaceful bridge. {}, I heard a loud “Trip-trap!” above my head. {}, I went up to say hello. {}, the Big Goat knocked me into the river. {}, I gave up and moved to a quiet cave to knit socks.",
    answers: [["Suddenly", "Unexpectedly"], ["After that"], ["Unexpectedly", "Suddenly"], ["Finally"]],
    distinct: [0, 2],
  },
  {
    title: "A crown for the smallest frog",
    instruction: "Use each connector once. Think about whether the story jumps forward, switches location or reaches a result after a long wait.",
    bank: ["Meanwhile", "Later", "Eventually", "Once upon a time"],
    text: "{}, a village held a race to choose its next leader. As the riders crossed the field, the smallest frog was searching for a short cut by the river. {}, at the finish line, the judge was still setting up the flag. {}, when the judge checked the results that evening, she discovered that the frog had finished first. The council argued for three weeks. {}, it agreed to honour the result and gave the frog a tiny crown.",
    answers: [["Once upon a time"], ["Meanwhile"], ["Later"], ["Eventually"]],
  },
  {
    title: "The shoe shop at midnight",
    instruction: "Use each connector once. Find the opening, the reason, the contrast and the final step.",
    bank: ["Because", "In the beginning", "Although", "Finally"],
    text: "{}, the shoemaker’s shoes were all the same size. One night, the elves made six different pairs {} the village children needed boots. {} the new shoes looked strange, the children loved them. The elves finished the last pair, put away their tools and, {}, turned off the lamp.",
    answers: [["In the beginning"], ["because"], ["Although"], ["finally"]],
  },
];

const connectorChoices = [
  ["The baker was decorating the cake. ___, his sister was wrapping the gifts in the next room.",
    ["After that", "Meanwhile", "Eventually", "Once upon a time"], 1, "Both actions were happening at the same time."],
  ["The guard opened the gate. ___, he led the visitors inside.",
    ["Meanwhile", "Although", "In the beginning", "After that"], 3, "Leading the visitors inside was the next step."],
  ["___ the cave was dark, Mina could still see the glow of the compass.",
    ["Although", "Meanwhile", "Because", "Finally"], 0, "The glow was visible despite the darkness."],
  ["The bridge was unsafe ___ the flood had damaged its supports.",
    ["although", "later", "because", "meanwhile"], 2, "The damage explains the danger."],
  ["___, someone knocked three times without warning.",
    ["Eventually", "Later", "Meanwhile", "Suddenly"], 3, "Without warning signals an abrupt event."],
  ["The last train had already left. ___, the station clock began running backwards.",
    ["Because", "Unexpectedly", "Although", "Once upon a time"], 1, "A clock running backwards is a surprise."],
];

const joins = [
  ["Although", "I have very sharp teeth. I only eat pumpkin soup.", "Although I have very sharp teeth, I only eat pumpkin soup."],
  ["Because", "The prince woke me up from my nap. I was extremely grumpy.", "I was extremely grumpy because the prince woke me up from my nap."],
  ["Although", "The bridge looked safe. One of its ropes had snapped.", "Although the bridge looked safe, one of its ropes had snapped."],
  ["Because", "The guide had lost the map. We took the wrong path.", "Because the guide had lost the map, we took the wrong path."],
  ["Although", "The village had warned him about the dragon. The baker offered it a seat.", "Although the village had warned him about the dragon, the baker offered it a seat."],
  ["Because", "Mina had been searching for hours. She decided to take a break.", "Mina decided to take a break because she had been searching for hours."],
  ["Although", "The glass shoe was cracked. It still fitted perfectly.", "Although the glass shoe was cracked, it still fitted perfectly."],
  ["Because", "Nobody was watching the door. The goat slipped into the kitchen.", "The goat slipped into the kitchen because nobody was watching the door."],
];

const gameCards = [
  ["The innkeeper ___ the front door just as the last guest ___.",
    ["shut / left", "had shut / had left", "was shut / had left", "had been shutting / was left"], 0, 10,
    "Shut and left are two completed events at nearly the same time."],
  ["We ___ the old map by candlelight when the wind suddenly ___ the flame out.",
    ["had examined / was blowing", "examined / had blown", "were examining / blew", "had been examined / blew"], 2, 15,
    "Examining the map was in progress when the wind blew out the flame."],
  ["When Lena arrived at the pier, the ferry was already halfway across the river. It ___ without her.",
    ["was leaving", "leaves", "had been leaving", "had left"], 3, 10,
    "The ferry’s departure was complete before Lena arrived."],
  ["His hands were muddy because he ___ in the garden for three hours before dinner.",
    ["was digging", "had been digging", "had been dug", "digs"], 1, 10,
    "Had been digging links an earlier activity and its duration to the muddy hands."],
  ["First, the thief ___ the note. Then he ___ into the crowd.",
    ["had been reading / vanished", "read / was vanishing", "read / vanished", "was reading / had vanished"], 2, 10,
    "First and then give two completed main events in order."],
  ["At the exact moment the photo was taken, the twins ___ across the finish line, side by side.",
    ["were running", "had run", "was running", "had been run"], 0, 10,
    "Were running shows what the twins were doing at the moment of the photo."],
  ["By the time the stage lights went on, all twelve actors ___ their costumes.",
    ["are putting on", "had put on", "were put on", "had been put on"], 1, 10,
    "All twelve actors were already dressed when the lights came on."],
  ["The audience ___ for half an hour when the curtain finally ___.",
    ["waited / had opened", "was waiting / has opened", "had been waited / opened", "had been waiting / opened"], 3, 15,
    "Had been waiting gives the duration up to the completed opening of the curtain."],
  ["The fox ___ over the wall, ___ up the basket and carried it away.",
    ["was jumping / picked", "had jumped / was picking", "had been jumping / had picked", "jumped / picked"], 3, 15,
    "The three completed actions tell us what the fox did in order."],
  ["We ___ to each other when the teacher suddenly ___ our names.",
    ["had whispered / had called", "were whispering / called", "were whispered / called", "whispered / was calling"], 1, 15,
    "The whispering was already in progress when the teacher called their names."],
  ["We could get in easily because the caretaker ___ both gates before we arrived.",
    ["had unlocked", "was unlocking", "had been unlocked", "has unlocked"], 0, 10,
    "Both gates were already unlocked. The past perfect marks that earlier result."],
  ["The cat’s paws were wet. It ___ along the riverbank just before it came inside.",
    ["has been walking", "has walked", "had been walking", "was walked"], 2, 10,
    "The earlier walk explains how the cat’s paws got wet."],
  ["Yesterday, the doorbell ___ twice. I opened the door and found a parcel.",
    ["rung", "rang", "had been ringing", "ringed"], 1, 10,
    "Rang is the irregular past simple and gives the first event in the sequence."],
  ["While the choir ___, the stage manager ___ a phone ring in the wings.",
    ["was performing / heard", "had performed / hears", "performed / had heard", "was performed / heard"], 0, 15,
    "The performance was in progress when the manager heard the ring."],
  ["Before the guide arrived, Mina ___ every inscription on the wall. She already had a complete record.",
    ["was copying", "had been copied", "was copied", "had copied"], 3, 10,
    "A complete record shows the copying had finished before the guide arrived."],
  ["The clockmaker’s eyes were tired. She ___ at tiny gears for hours by the time she put her tools down.",
    ["was staring", "had been stared", "had been staring", "has been staring"], 2, 10,
    "Had been staring shows the length of the activity up to the moment she stopped."],
  ["The knight ___ his helmet on the table and sat down beside the fire.",
    ["was laying", "has laid", "laid", "had been laying"], 2, 10,
    "Laid is the irregular past simple of lay. He put the helmet down, then sat."],
  ["I saw Nura through the window at eight. She ___ dinner and her brothers ___ the table.",
    ["was making / were setting", "were making / was setting", "had been made / set", "made / had set"], 0, 15,
    "Both activities were in progress when the narrator looked through the window."],
  ["The jar was empty when we opened it. The children ___ all the biscuits.",
    ["were eating", "had eaten", "had been eaten", "eats"], 1, 10,
    "The children finished the biscuits before the jar was opened."],
  ["When I finally found the signal, I ___ to call you for nearly twenty minutes.",
    ["was trying", "have been trying", "had been tried", "had been trying"], 3, 15,
    "Had been trying shows how long the attempts continued before the signal returned."],
  ["Meral ___ the ticket, dropped it into the box and stepped onto the boat.",
    ["was tearing", "tore", "had been tearing", "teared"], 1, 10,
    "Tore is the past simple of tear and begins the sequence of actions."],
  ["While we ___ outside the theatre, the last bus suddenly ___ around the corner.",
    ["had been waited / appeared", "waited / has appeared", "were waiting / appeared", "waited / had appeared"], 2, 15,
    "Waiting provides the background for the bus’s sudden arrival."],
  ["By the time the competition began, Emre ___ the rules, so he needed the judge’s help.",
    ["wasn’t reading", "hasn’t read", "hadn’t been read", "hadn’t read"], 3, 15,
    "Hadn’t read shows what Emre had failed to do before the competition began."],
  ["Their shoes were covered in dust. They ___ along the dry road for hours when the bus finally ___.",
    ["had been walking / stopped", "were walking / has stopped", "had been walked / stopped", "walked / had been stopping"], 0, 15,
    "Had been walking explains the dust and shows the duration up to the bus stopping."],
];

const writingTasks = [
  {
    title: "Retell a familiar tale",
    prompt: "Tell part of a folk tale from an unexpected character’s point of view. Give the character a reason to act differently. Try the Wolf, the Troll or a character of your choice.",
    model: "Once upon a time, the Wolf lived near a village of straw houses. One evening, he was carrying soup to his sick neighbour when a door flew open. He had cooked the soup that afternoon, and he had been walking through the rain for an hour. Although the pig was afraid, he stepped outside because he recognised the smell of pumpkin. Finally, the Wolf handed him the soup. The pig invited him in and told him who had really blown the houses down.",
  },
  {
    title: "Invent a new ending for Mina",
    prompt: "Continue from the moment Mina opens the compass. What does the needle point to? Give the compass an unexpected purpose and bring the story to a close.",
    model: "Mina opened the compass and saw the needle swing towards the village. She was watching it trace small circles when a light flashed in a distant window. Her grandfather had left a message inside the lid. He had been testing signals for months when he discovered that the compass could find anyone who needed help. Meanwhile, the tide was rising below the village bridge. Mina ran downhill because she could see someone waving from the far bank. Finally, the needle pointed straight at a goat wearing the captain’s hat.",
  },
];

const writingChecklist = [
  "I moved the plot forward with the past simple.",
  "I showed something already in progress with the past continuous.",
  "I gave an earlier completed event with the past perfect simple.",
  "I showed how long an earlier activity had been going on with the past perfect continuous.",
  "I used an opening, a time connector, a reason or contrast, and a closing.",
];
