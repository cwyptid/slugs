// VN Dialogue Scene Data
"use strict";

// ========================
// SCENE DATA (VN MODE)
// ========================

function setupScenes() {
  // ===== OPENING SEQUENCE (SCENES 1000-1099) =====

  scenes[1000] = {
    text: "Hey! Oh wow, hi!",
    image: assets.hopeful,
    keys: [],
    nextPages: [1001],
  };

  scenes[1001] = {
    text: "[PLAYER_NAME]? Is that you?\n[1] Slime Tony?!\n[2] Tony? It's been forever!",
    image: assets.hopeful,
    keys: ["1", "2"],
    nextPages: [1002, 1002],
  };

  scenes[1002] = {
    text: "Yeah! You recognized me? I know I've changed a bit...",
    image: assets.shy,
    keys: [],
    nextPages: [1003],
  };

  scenes[1003] = {
    text: "It's great seeing you again.\n[1] What are you up to? Someone's been gardening up a storm.\n[2] You know who's responsible for these plants?",
    image: assets.smile,
    keys: ["1", "2"],
    nextPages: [1010, 1010],
  };

  scenes[1010] = {
    text: "That'd be me! Picked up the hobby a while back.",
    image: assets.happy,
    keys: [],
    nextPages: [1010.5],
  };

  scenes["1010.5"] = {
    text: "Kind of a long story how I got into it.\n[1] I'm always down for story time.\n[2] I've got time to kill.",
    image: assets.explaining,
    keys: ["1", "2"],
    nextPages: [1011, 1011],
  };

  scenes[1011] = {
    text: "In that case... would you mind helping me water? We could catch up while we work.\n[1] Sure!\n[2] Sounds like a plan.",
    image: assets.contemplative,
    keys: ["1", "2"],
    nextPages: [1050, 1060],
  };

  // ===== BRANCH X: "Sure!" =====
  scenes[1050] = {
    text: "My watering can should be here somewhere. Just click on the plants to give them a sip.\n",
    image: assets.explaining,
    keys: [],
    nextPages: [1070],
  };

  // ===== BRANCH Y: "Sounds like a plan" =====
  scenes[1060] = {
    text: "Rad! It's nice to have company.",
    image: assets.smile,
    keys: [],
    nextPages: [1060.5],
  };

  scenes["1060.5"] = {
    text: "My watering can should be here somewhere. Just click on the plants to give them a sip.\n",
    image: assets.explaining,
    keys: [],
    nextPages: [1070],
  };

  // ===== CLOSING SCENE =====
  scenes[1070] = {
    text: "And [PLAYER_NAME]? I'm real glad you're here.",
    image: assets.warm,
    keys: [],
    nextPages: [],
    isEndingScene: true,
  };

  // ===== HERB CONVERSATION =====

  // Scene 0: Opening
  scenes[0] = {
    text: "Ah, the herbs. These are pretty hardy.\n[1] What kind are they?\n[2] They smell amazing.\n[3] Do you cook with them?",
    image: assets.happy,
    keys: ["1", "2", "3"],
    nextPages: [10, 20, 30],
  };

  // ===== BRANCH 1A: "What kind are they?" =====
  scenes[10] = {
    text: "This little fella is thyme, and that's rosemary over there.",
    image: assets.explaining,
    keys: [],
    nextPages: [],
  };

  scenes[11] = {
    text: "I didn't know a thing about herbs when I started. Had to look everything up.\n[1] That's cool that you taught yourself.\n[2] Must have been a lot of work.",
    image: assets.shy,
    keys: ["1", "2"],
    nextPages: [15, 15],
  };

  scenes[15] = {
    text: "You think so? I'm not all that.",
    image: assets.warm,
    keys: [],
    nextPages: [12],
  };

  scenes[12] = {
    text: "I just read books and blogs mostly. Took more trial and error than I'd have liked.\n",
    image: assets.smile,
    keys: [],
    nextPages: [],
  };

  scenes[13] = {
    text: "Killed a few plants before I had things figured out...",
    image: assets.rueful,
    keys: [],
    nextPages: [],
  };

  scenes[14] = {
    text: "But that's to be expected! They say failure's part of learning.",
    image: assets.peaceful,
    keys: [],
    nextPages: [50], // Converge to ending
  };

  // ===== BRANCH 1B: "They smell amazing" =====
  scenes[20] = {
    text: "Right? That's my favorite thing about them.",
    image: assets.happy,
    keys: [],
    nextPages: [],
  };

  scenes[21] = {
    text: "When it's hot out, you can smell them from across the garden.\n[1] It's really peaceful here.\n[2] Must be nice to work with.",
    image: assets.warm,
    keys: ["1", "2"],
    nextPages: [22, 25], // Branch 1B-1, 1B-2
  };

  // Branch 1B-1: "It's peaceful here"
  scenes[22] = {
    text: "It is, that's why I like it.",
    image: assets.warm,
    keys: [],
    nextPages: [],
  };

  scenes[23] = {
    text: "The world is loud and scary sometimes.",
    image: assets.rueful,
    keys: [],
    nextPages: [],
  };

  scenes[24] = {
    text: "But here? It's like all my worries fade away.",
    image: assets.peaceful,
    keys: [],
    nextPages: [50], // Converge to ending
  };

  // Branch 1B-2: "Must be nice to work with"
  scenes[25] = {
    text: "Yeah. There's something grounding about it.",
    image: assets.smile,
    keys: [],
    nextPages: [],
  };

  scenes[26] = {
    text: "Nothing quite like getting your hands dirty and smelling the earth.",
    image: assets.peaceful,
    keys: [],
    nextPages: [],
  };

  scenes[27] = {
    text: "Makes me feel present, you know?",
    image: assets.warm,
    keys: [],
    nextPages: [50], // Converge to ending
  };

  // ===== BRANCH 1C: "Cook with them" =====
  scenes[30] = {
    text: "Sometimes! Not as much as I probably should.",
    image: assets.smile,
    keys: [],
    nextPages: [],
  };

  scenes[31] = {
    text: "Mostly I just like having them around.\n[1] Just for the vibes?\n[2] That's fair.",
    image: assets.shy,
    keys: ["1", "2"],
    nextPages: [32, 35], // Branch 1C-1, 1C-2
  };

  // Branch 1C-1: "For the vibes"
  scenes[32] = {
    text: "Right! They don't have to be useful.",
    image: assets.happy,
    keys: [],
    nextPages: [],
  };

  scenes[33] = {
    text: "They can just exist and smell nice.",
    image: assets.peaceful,
    keys: [],
    nextPages: [50], // Converge to ending
  };

  // Branch 1C-2: "That's fair"
  scenes[35] = {
    text: "Yeah. like, not everything needs a purpose, you know?",
    image: assets.confident,
    keys: [],
    nextPages: [],
  };

  scenes[36] = {
    text: "Them just being here is enough for me.",
    image: assets.warm,
    keys: [],
    nextPages: [50], // Converge to ending
  };

  // ===== ENDING (converges from all branches) =====
  scenes[50] = {
    text: "Anyway, thanks for watering them. I owe you.",
    image: assets.warm,
    keys: [],
    nextPages: [], // Auto-return to garden after this
    isEndingScene: true,
  };

  // ===== FLOWERS CONVERSATION =====

  // Scene 100: Opening
  scenes[100] = {
    text: "These ones are just for looking at.\n[1] They're really pretty.\n[2] What kind are they?",
    image: assets.peaceful,
    keys: ["1", "2"],
    nextPages: [110, 120], // Branch 2A, 2B
  };

  // ===== BRANCH 2A: "They're really pretty" =====
  scenes[110] = {
    text: "Thanks! I think so too.",
    image: assets.shy,
    keys: [],
    nextPages: [111],
  };

  scenes[111] = {
    text: "You know, I used to feel kinda silly about liking pretty things.\n[1] Why?\n[2] That's not silly.",
    image: assets.sadPeaceful,
    keys: ["1", "2"],
    nextPages: [112, 115], // Branch 2A-1, 2A-2
  };

  // Branch 2A-1: "Why"
  scenes[112] = {
    text: "I don't know. It was like... I had to earn it somehow?",
    image: assets.anxious,
    keys: [],
    nextPages: [113],
  };

  scenes[113] = {
    text: "Like since they're just for aesthetics, I didn't need them. Something so indulgent...\n",
    image: assets.rueful,
    keys: [],
    nextPages: [114],
  };

  scenes[114] = {
    text: "But flowers don't care. They don't even know how pretty they are! They just... exist.\n",
    image: assets.warm,
    keys: [],
    nextPages: [150], // Converge to ending
  };

  // Branch 2A-2: "That's not silly"
  scenes[115] = {
    text: "I know it's weird... I just find it hard to believe.",
    image: assets.shy,
    keys: [],
    nextPages: [116],
  };

  scenes[116] = {
    text: "Beautiful things are a part of life too. Even if they don't serve a purpose.",
    image: assets.peaceful,
    keys: [],
    nextPages: [150], // Converge to ending
  };

  // ===== BRANCH 2B: "What kind are they?" =====
  scenes[120] = {
    text: "Honestly? Not sure of all the names.",
    image: assets.happy,
    keys: [],
    nextPages: [121],
  };

  scenes[121] = {
    text: "I just picked ones I thought were pretty when I was at the garden center.\n[1] That's a good way to choose.\n[2] Following your instincts?",
    image: assets.shy,
    keys: ["1", "2"],
    nextPages: [122, 125], // Branch 2B-1, 2B-2
  };

  // Branch 2B-1: "Good way to choose"
  scenes[122] = {
    text: "I think so too. Not everything needs to be researched and planned.",
    image: assets.happy,
    keys: [],
    nextPages: [123],
  };

  scenes[123] = {
    text: "Sometimes you just... pick what makes you happy.",
    image: assets.happy,
    keys: [],
    nextPages: [150], // Converge to ending
  };

  // Branch 2B-2: "Following your instincts"
  scenes[125] = {
    text: "Yeah. I'm trying to do that more.",
    image: assets.assured,
    keys: [],
    nextPages: [126],
  };

  scenes[126] = {
    text: "Listening to what I want instead of chickening out.",
    image: assets.confident,
    keys: [],
    nextPages: [127],
  };

  scenes[127] = {
    text: "It's harder than it sounds, but it's been worth it. Makes the garden feel more like mine, y'know?\n",
    image: assets.warm,
    keys: [],
    nextPages: [150], // Converge to ending
  };

  // ===== ENDING (converges from all branches) =====
  scenes[150] = {
    text: "They make the garden feel more like a home, I think. I'm glad you like them.",
    image: assets.smile,
    keys: [],
    nextPages: [],
    isEndingScene: true,
  };

  // ===== WILDPATCH CONVERSATION =====

  // Scene 200: Opening
  scenes[200] = {
    text: "I leave this part alone.\n[1] On purpose?\n[2] It looks nice wild.\n[3] Don't you worry about it?",
    image: assets.peaceful,
    keys: ["1", "2", "3"],
    nextPages: [210, 220, 230], // Branch 3A, 3B, 3C
  };

  // ===== BRANCH 3A: "On purpose?" =====
  scenes[210] = {
    text: "Yep. I wanted one part that just... does its own thing.",
    image: assets.warm,
    keys: [],
    nextPages: [211],
  };

  scenes[211] = {
    text: "Not everything needs my intervention.\n[1] I bet that takes discipline.\n[2] Doesn't that drive you crazy?",
    image: assets.confident,
    keys: ["1", "2"],
    nextPages: [212, 212], // Branch 3A-1, 3A-2 (same path for both)
  };

  // Branch 3A-1: "That takes discipline"
  scenes[212] = {
    text: "It does, actually! My first instinct is to control everything.",
    image: assets.happy,
    keys: [],
    nextPages: [213],
  };

  scenes[213] = {
    text: "Make it neat. Organized. Safe.",
    image: assets.anxious,
    keys: [],
    nextPages: [214],
  };

  scenes[214] = {
    text: "But they say some things are better wild.",
    image: assets.confident,
    keys: [],
    nextPages: [300], // Converge to ending
  };

  // ===== BRANCH 3B: "It looks nice wild" =====
  scenes[220] = {
    text: "I think so too! It's nice to see nature at work.",
    image: assets.warm,
    keys: [],
    nextPages: [221],
  };

  scenes[221] = {
    text: "It's not trying to be anything other than what it is.\n[1] It takes orders from no man.\n[2] Living the dream.",
    image: assets.peaceful,
    keys: ["1", "2"],
    nextPages: [225, 222], // Branch 3B-1, 3B-2
  };

  // Branch 3B-1: "Living the dream"
  scenes[222] = {
    text: "You can say that again.",
    image: assets.happy,
    keys: [],
    nextPages: [223],
  };

  scenes[223] = {
    text: "You know, sometimes I wish I was one of these plants. Or a wild creature.",
    image: assets.contemplative,
    keys: [],
    nextPages: [224],
  };

  scenes[224] = {
    text: "It's dumb, but I'd have a clear idea of my objective that way. Wouldn't feel so lost..\n",
    image: assets.rueful,
    keys: [],
    nextPages: [300],
  };

  // Branch 3B-2: "Takes orders from no man"
  scenes[225] = {
    text: "Exactly. These plants don't need to impress anyone.",
    image: assets.confident,
    keys: [],
    nextPages: [226],
  };

  scenes[226] = {
    text: "They're just alive. Just here. Ain't nothing wrong with that.",
    image: assets.peaceful,
    keys: [],
    nextPages: [300], // Converge to ending
  };

  // ===== BRANCH 3C: "Don't you worry?" =====
  scenes[230] = {
    text: "Sometimes, but I'm learning that worry doesn't help.",
    image: assets.smile,
    keys: [],
    nextPages: [231],
  };

  scenes[231] = {
    text: "This patch will grow or it won't. My worrying won't change that.\n[1] That takes a lot of letting go.\n[2] Sounds freeing.",
    image: assets.peaceful,
    keys: ["1", "2"],
    nextPages: [232, 235], // Branch 3C-1, 3C-2
  };

  // Branch 3C-1: "Letting go"
  scenes[232] = {
    text: "I want to control outcomes. Keep bad things from happening.",
    image: assets.anxious,
    keys: [],
    nextPages: [233],
  };

  scenes[233] = {
    text: "But I can't... so I practice letting go here.",
    image: assets.rueful,
    keys: [],
    nextPages: [300], // Converge to ending
  };

  // Branch 3C-2: "Freeing"
  scenes[235] = {
    text: "It is! I don't have to think about this corner at all.",
    image: assets.happy,
    keys: [],
    nextPages: [236],
  };

  scenes[236] = {
    text: "No planning, no maintenance schedule, no 'is this optimal?'",
    image: assets.confident,
    keys: [],
    nextPages: [237],
  };

  scenes[237] = {
    text: "It just does its thing.",
    image: assets.warm,
    keys: [],
    nextPages: [300], // Converge to ending
  };

  // ===== ENDING (converges from all branches) =====
  scenes[300] = {
    text: "I like having it here. Reminds me to let things be.",
    image: assets.smile,
    keys: [],
    nextPages: [],
    isEndingScene: true,
  };

  // ===== TOMATOES CONVERSATION =====

  // Scene 400: Opening
  scenes[400] = {
    text: "Tomatoes are interesting little dudes. They need support.\n[1] The stakes?\n[2] They look heavy.\n[3] How do you know when they're ready?",
    image: assets.warm,
    keys: ["1", "2", "3"],
    nextPages: [410, 420, 430], // Branch 4A, 4B, 4C
  };

  // ===== BRANCH 4A: "The stakes?" =====
  scenes[410] = {
    text: "Yeah. See how I've got them strapped to these stakes here?",
    image: assets.explaining,
    keys: [],
    nextPages: [411],
  };

  scenes[411] = {
    text: "Without them, the plants would collapse under the weight of the fruits.\n[1] Talk about high maintenance...\n[2] They'd break otherwise?",
    image: assets.assured,
    keys: ["1", "2"],
    nextPages: [412, 415], // Branch 4A-1, 4A-2
  };

  // Branch 4A-1: "High maintenance"
  scenes[412] = {
    text: "It's necessary. They're built to climb, and to lean, so their fruit can grow bigger and juicer.\n",
    image: assets.confident,
    keys: [],
    nextPages: [413],
  };

  scenes[413] = {
    text: "With the proper support, they're able to reach their potential.",
    image: assets.peaceful,
    keys: [],
    nextPages: [450], // Converge to ending
  };

  // Branch 4A-2: "They'd break"
  scenes[415] = {
    text: "Sort of. The weight of their own fruit can crush the stems, or they'd grow across the ground.\n",
    image: assets.assured,
    keys: [],
    nextPages: [416],
  };

  scenes[416] = {
    text: "Without something to lean on, they can't grow fully.",
    image: assets.explaining,
    keys: [],
    nextPages: [450], // Converge to ending
  };

  // ===== BRANCH 4B: "They look heavy" =====
  scenes[420] = {
    text: "They are. All that fruit weighs them down.",
    image: assets.explaining,
    keys: [],
    nextPages: [421],
  };

  scenes[421] = {
    text: "That's why they need the stakes. To hold the weight they can't carry alone.\n[1] Makes sense.\n[2] Guess we all need support sometimes.",
    image: assets.warm,
    keys: ["1", "2"],
    nextPages: [422, 425], // Branch 4B-1, 4B-2
  };

  // Branch 4B-1: "Makes sense"
  scenes[422] = {
    text: "Yeah, it's just how things work.",
    image: assets.peaceful,
    keys: [],
    nextPages: [423],
  };

  scenes[423] = {
    text: "Some things need a little extra help. That's okay.",
    image: assets.warm,
    keys: [],
    nextPages: [450], // Converge to ending
  };

  // Branch 4B-2: "We all need support"
  scenes[425] = {
    text: "Yeah. We do.",
    image: assets.peaceful,
    keys: [],
    nextPages: [426],
  };

  scenes[426] = {
    text: "It's only natural, after all.",
    image: assets.warm,
    keys: [],
    nextPages: [450], // Converge to ending
  };

  // ===== BRANCH 4C: "When they're ready?" =====
  scenes[430] = {
    text: "Well... when they're fully red and a little soft, that's when you pick them.",
    image: assets.explaining,
    keys: [],
    nextPages: [431.5],
  };

  scenes[431.5] = {
    text: "Before that, they need a bit more time. Any later, and they get all yucky.",
    image: assets.explaining,
    keys: [],
    nextPages: [431],
  };

  scenes[431] = {
    text: "I'm a bit nervous it's going to pass me by, to be honest.\n[1] That timing matters.\n[2] Things change all the time.",
    image: assets.shy,
    keys: ["1", "2"],
    nextPages: [432, 435], // Branch 4C-1, 4C-2
  };

  // Branch 4C-1: "Timing matters"
  scenes[432] = {
    text: "It does, not just with plants, but with everything.",
    image: assets.assured,
    keys: [],
    nextPages: [433],
  };

  scenes[433] = {
    text: "Sometimes you have to wait... sometimes you have to act.",
    image: assets.assured,
    keys: [],
    nextPages: [434],
  };

  scenes[434] = {
    text: "Figuring out which is which... that's the hard part.",
    image: assets.contemplative,
    keys: [],
    nextPages: [450], // Converge to ending
  };

  // Branch 4C-2: "Things change"
  scenes[435] = {
    text: "You've got that right. Whether you're ready or not.",
    image: assets.wistful,
    keys: [],
    nextPages: [436],
  };

  scenes[436] = {
    text: "All you can do is pay attention and respond.",
    image: assets.contemplative,
    keys: [],
    nextPages: [437],
  };

  scenes[437] = {
    text: "That's all any of us can do.",
    image: assets.peaceful,
    keys: [],
    nextPages: [450], // Converge to ending
  };

  // ===== ENDING (converges from all branches) =====
  scenes[450] = {
    text: "These ones should be ready to harvest soon.",
    image: assets.warm,
    keys: [],
    nextPages: [],
    isEndingScene: true,
  };

  // ===== SEEDLING CONVERSATION (Scene 500) =====
  // Scene 500: Opening
  scenes[500] = {
    text: "This one's not doing great.\n[1] What's wrong with it?\n[2] Do you think it'll make it?",
    image: assets.rueful,
    keys: ["1", "2"],
    nextPages: [510, 520], // Branch 5A, 5B
  };

  // ===== BRANCH 5A: "What's wrong?" =====
  scenes[510] = {
    text: "I'm not sure exactly. It sprouted just fine, but it's been struggling since.",
    image: assets.wistful,
    keys: [],
    nextPages: [511],
  };

  scenes[511] = {
    text: "Could be the soil, or maybe even disease. It's hard to tell when you can't ask it what's up.\n\n[1] Can you fix it?\n[2] That sounds frustrating.",
    image: assets.contemplative,
    keys: ["1", "2"],
    nextPages: [512, 514], // Branch 5A-1, 5A-2
  };
  // Branch 5A-1: "Can you fix it?"
  scenes[512] = {
    text: "I've been adjusting things. Sometimes more water, sometimes less water. Been moving it around a bit, too.\n",
    image: assets.anxious,
    keys: [],
    nextPages: [513],
  };

  scenes[513] = {
    text: "I guess sometimes there's just nothing you can do.",
    image: assets.sadPeaceful,
    keys: [],
    nextPages: [550], // Converge to ending
  };

  // Branch 5A-2: "That's frustrating"
  scenes[514] = {
    text: "Very. I want to do the right thing, but I'm running out of options.",
    image: assets.wistful,
    keys: [],
    nextPages: [515],
  };

  scenes[515] = {
    text: "I just need to keep trying and hope it pulls through.",
    image: assets.assured,
    keys: [],
    nextPages: [516],
  };

  scenes[516] = {
    text: "But if it doesn't... well, I guess that's just how it goes sometimes.",
    image: assets.sadPeaceful,
    keys: [],
    nextPages: [550], // Converge to ending
  };

  // ===== BRANCH 5B: "Will it make it?" =====
  scenes[520] = {
    text: "I don't know.",
    image: assets.contemplative,
    keys: [],
    nextPages: [521],
  };

  scenes[521] = {
    text: "Probably not, if I'm being realistic.\n[1] I'm sorry.\n[2] That's really hard.",
    image: assets.anxious,
    keys: ["1", "2"],
    nextPages: [522, 525], // Branch 5B-1, 5B-2
  };

  // Branch 5B-1: "I'm sorry"
  scenes[522] = {
    text: "Thanks. I don't mean to be a downer, it's just... hard not knowing.",
    image: assets.sadPeaceful,
    keys: [],
    nextPages: [523],
  };

  scenes[523] = {
    text: "But not everything is up to me. I did what I could, and now I just have to wait and see.\n",
    image: assets.wistful,
    keys: [],
    nextPages: [524],
  };

  scenes[524] = {
    text: "I want to see things through. I need to know I did everything I could.",
    image: assets.rueful,
    keys: [],
    nextPages: [550], // Converge to ending
  };

  // Branch 5B-2: "That's really hard"
  scenes[525] = {
    text: "It is.",
    image: assets.sadPeaceful,
    keys: [],
    nextPages: [526],
  };

  scenes[526] = {
    text: "Watching something struggle when you can't fix it...",
    image: assets.wistful,
    keys: [],
    nextPages: [527],
  };

  scenes[527] = {
    text: "All you can do is keep showing up, whether it makes a difference or not.",
    image: assets.assured,
    keys: [],
    nextPages: [550], // Converge to ending
  };

  // ===== ENDING (converges from all branches) =====
  scenes[550] = {
    text: "Even if it doesn't make it... I'm just glad it sprouted at all.",
    image: assets.peaceful,
    keys: [],
    nextPages: [], // Auto-return to garden after this
    isEndingScene: true,
  };

  // ===== INTERACTIVE AREA CONVERSATION (Scene 600 - Empty Plot) =====
  // Scene 600: Opening
  scenes[600] = {
    text: "I haven't planted a thing here yet.\n[1] What'll you plant?\n[2] Saving it for something special?\n[3] Why leave all this empty space?",
    image: assets.shy,
    keys: ["1", "2", "3"],
    nextPages: [610, 620, 630], // Branch 6A, 6B, 6C
  };

  // ===== BRANCH 6A: "What will you plant?" =====
  scenes[610] = {
    text: "Not too sure yet.",
    image: assets.contemplative,
    keys: [],
    nextPages: [611],
  };

  scenes[611] = {
    text: "I've been thinking about it, but I don't have much of an answer.\n[1] That's fine, take your time.\n[2] I bet you'll know when you're ready.",
    image: assets.contemplative,
    keys: ["1", "2"],
    nextPages: [612, 615], // Branch 6A-1, 6A-2
  };

  // Branch 6A-1: "Take your time"
  scenes[612] = {
    text: "Thanks. I think I need to.",
    image: assets.warm,
    keys: [],
    nextPages: [613],
  };

  scenes[613] = {
    text: "I spent so long forcing decisions before I was ready.",
    image: assets.wistful,
    keys: [],
    nextPages: [614],
  };

  scenes[614] = {
    text: "Uncertainty shouldn't be my enemy. I need the space to think things through.",
    image: assets.peaceful,
    keys: [],
    nextPages: [650], // Converge to ending
  };

  // Branch 6A-2: "You'll know"
  scenes[615] = {
    text: "I think so too. When the right thing comes along, I'll feel it.",
    image: assets.happy,
    keys: [],
    nextPages: [616],
  };

  scenes[616] = {
    text: "Until that moment comes, this space can just... be potential.",
    image: assets.warm,
    keys: [],
    nextPages: [650], // Converge to ending
  };

  // ===== BRANCH 6B: "Something special?" =====
  scenes[620] = {
    text: "Maybe. I haven't decided if it needs to be special or just... what feels right.",
    image: assets.contemplative,
    keys: [],
    nextPages: [621],
  };

  scenes[621] = {
    text: "I'm trying to teach myself not everything has to be profound.",
    image: assets.warm,
    keys: [],
    nextPages: [625],
  };

  scenes[625] = {
    text: "I don't wanna overthink it or try to optimize it, or whatever.",
    image: assets.shy,
    nextPages: [626],
  };

  scenes[626] = {
    text: "This empty plot is good practice.",
    image: assets.warm,
    keys: [],
    nextPages: [650], // Converge to ending
  };

  // ===== BRANCH 6C: "Why leave it empty?" =====
  scenes[630] = {
    text: "Because I'm not ready to fill it yet.",
    image: assets.confident,
    keys: [],
    nextPages: [631],
  };

  scenes[631] = {
    text: "And that's okay. Not everything needs to be decided right now.\n[1] Keep being patient with yourself.\n[2] I guess it'll always be here.",
    image: assets.happy,
    keys: ["1", "2"],
    nextPages: [632, 635], // Branch 6C-1, 6C-2
  };

  // Branch 6C-1: "Be patient"
  scenes[632] = {
    text: "Yeah. Yeah, I should.",
    image: assets.contemplative,
    keys: [],
    nextPages: [633],
  };

  scenes[633] = {
    text: "Rushing never helped anything grow.",
    image: assets.warm,
    keys: [],
    nextPages: [634],
  };

  scenes[634] = {
    text: "Not plants, not people.",
    image: assets.peaceful,
    keys: [],
    nextPages: [650], // Converge to ending
  };

  // Branch 6C-2: "It'll always be here"
  scenes[635] = {
    text: "You have a point! The soil's not going anywhere.",
    image: assets.peaceful,
    keys: [],
    nextPages: [636],
  };

  scenes[636] = {
    text: "When I know what should go here, I'll go ahead and plant it.",
    image: assets.warm,
    keys: [],
    nextPages: [637],
  };

  scenes[637] = {
    text: "Until then, it's just... possibility.",
    image: assets.happy,
    keys: [],
    nextPages: [650], // Converge to ending
  };

  // ===== ENDING (converges from all branches) =====
  scenes[650] = {
    text: "I like looking at it sometimes. Imagining what could grow here.",
    image: assets.peaceful,
    keys: [],
    nextPages: [], // Auto-return to garden after this
    isEndingScene: true,
  };

  // ===== SHELL CONVERSATION - EARLY (BEFORE ALL PLANTS WATERED) (SCENE 700+) =====
  scenes[700] = {
    text: "Oh. Yeah. That.",
    image: assets.rueful,
    keys: [],
    nextPages: [700.25],
  };

  scenes["700.25"] = {
    text: "That's... well, it's my shell. Or it was.\n[1] Oh yeah! You're not wearing it?\n[2] What happened to it?",
    image: assets.rueful,
    keys: ["1", "2"],
    nextPages: [710, 720], // Branch 7A, 7B
  };

  // ===== BRANCH 7A: "Oh yeah! You're not wearing it?" =====
  scenes[710] = {
    text: "No, not anymore. Haven't for a while.",
    image: assets.shy,
    keys: [],
    nextPages: [710.5],
  };

  scenes["710.5"] = {
    text: "It's kinda complicated. Can we... maybe come back to that?",
    image: assets.contemplative,
    keys: [],
    nextPages: [740],
  };

  // ===== BRANCH 7B: "What happened to it?" =====
  scenes[720] = {
    text: "Long story. A really long story.",
    image: assets.rueful,
    keys: [],
    nextPages: [720.5],
  };

  scenes["720.5"] = {
    text: "You mind if I tell you about it later? After we've watered a bit?",
    image: assets.shy,
    keys: [],
    nextPages: [740],
  };

  // ===== CONVERGE: Both branches lead here =====
  scenes[740] = {
    text: "I promise I'll explain. Just... gotta ease into it, you know?\n[1] Of course, no pressure.\n[2] Whenever you're ready.",
    image: assets.wistful,
    keys: ["1", "2"],
    nextPages: [750, 755], // Branch 7C, 7D
  };

  // ===== BRANCH 7C: "Of course, no pressure" =====
  scenes[750] = {
    text: "Thanks. I really appreciate that.",
    image: assets.smile,
    keys: [],
    nextPages: [760],
  };

  // ===== BRANCH 7D: "Whenever you're ready" =====
  scenes[755] = {
    text: "Thanks, [PLAYER_NAME]. That means a lot.",
    image: assets.smile,
    keys: [],
    nextPages: [760],
  };

  // ===== CONVERGE: Both branches lead here =====
  scenes[760] = {
    text: "Let's chill out and water some plants. It helps me think.",
    image: assets.warm,
    keys: [],
    nextPages: [],
    isEndingScene: true,
  };

  // ===== POST-GAME SHELL CONVERSATION (SCENE 800+) =====
  // Triggers if player has watered all plants AND visited the empty plot

  // SCENE 805: First time clicking shell after watering all plants (never clicked before)
  scenes[805] = {
    text: "Hey, so...",
    image: assets.assured,
    keys: [],
    nextPages: [806],
  };

  scenes[806] = {
    text: "I've been thinking. About why I don't have this on anymore.",
    image: assets.rueful,
    keys: [],
    nextPages: [807],
  };

  scenes[807] = {
    text: "You've probably been curious. Or maybe you haven't. I don't know. I shouldn't assume.\n",
    image: assets.shy,
    keys: [],
    nextPages: [808],
  };

  scenes[808] = {
    text: "But I want to tell you about it... if that's okay.\n[1] I'm all ears, dude.\n[2] Only if you're comfortable.",
    image: assets.warm,
    keys: ["1", "2"],
    nextPages: [810, 820], // Branch to same endpoints as the deflection path
  };

  // SCENE 800: Deflection path (if player clicked shell before watering all plants)
  scenes[800] = {
    text: "Okay. Good work. I think... I think I'm ready to talk about the shell now.",
    image: assets.assured,
    keys: [],
    nextPages: [800.5],
  };

  scenes["800.5"] = {
    text: "If you still want to hear about it. I shouldn't assume.\n[1] I'm all ears, dude.\n[2] Only if you're comfortable.",
    image: assets.wistful,
    keys: ["1", "2"],
    nextPages: [810, 820], // Branch 8A, 8B
  };

  // ===== BRANCH 8A: "I'm listening" =====
  scenes[810] = {
    text: "Thanks. Okay. Here goes.",
    image: assets.warm,
    keys: [],
    nextPages: [830],
  };

  // ===== BRANCH 8B: "Only if you're comfortable" =====
  scenes[820] = {
    text: "Hey, I am. I want to tell you.",
    image: assets.warm,
    keys: [],
    nextPages: [820.5],
  };

  scenes["820.5"] = {
    text: "You're one of the few people around who knew me... before.",
    image: assets.wistful,
    keys: [],
    nextPages: [830],
  };

  // ===== SHELL STORY CONTINUES =====
  scenes[830] = {
    text: "So, the shell...",
    image: assets.assured,
    keys: [],
    nextPages: [830.5],
  };

  scenes["830.5"] = {
    text: "When we last talked, I wasn't just wearing it. I was practically living in it...",
    image: assets.rueful,
    keys: [],
    nextPages: [],
    isEndingScene: true,
    startsCutscene: true, // transitions to cutscene mode instead of demo end
  };

  // ===== CUTSCENE 1 =====

  // CUTSCENE 1-1: tony_callback_1 frames
  scenes[1100] = {
    text: "The shell was supposed to solve all my problems, and for a while, it pretty much did.\n",
    cutsceneSprite: assets.cutsceneCallback1,
    keys: [],
    nextPages: [1117],
  };

  scenes[1117] = {
    text: "I wanted it for so long. Having that shell was everything I'd ever dreamed.",
    cutsceneSprite: assets.cutsceneCallback1,
    keys: [],
    nextPages: [1118],
  };

  scenes[1118] = {
    text: "It was mine, y'know? I picked it. I made it fit. Nobody handed it to me.",
    cutsceneSprite: assets.cutsceneCallback1,
    keys: [],
    nextPages: [1120],
  };

  scenes[1120] = {
    text: "For a good long while, that was the whole story.",
    cutsceneSprite: assets.cutsceneCallback1,
    keys: [],
    nextPages: [1101],
  };

  // scenes[1119] = {
  //   text: "Being a snail was the obvious choice.",
  //   cutsceneSprite: assets.cutsceneCallback1,
  //   keys: [],
  //   nextPages: [1101],
  // };

  scenes[1101] = {
    text: "Then everybody else got a say.",
    cutsceneSprite: assets.cutsceneCallback1,
    keys: [],
    nextPages: [],
    isEndingScene: true,
    startsCutscene: true,
    cutsceneTarget: 1115,
  };

  // CUTSCENE 1-2: tony_callback_2 frames

  scenes[1115] = {
    text: "And, after a while… it started to get heavy.",
    cutsceneSprite: assets.cutsceneCallback2,
    keys: [],
    nextPages: [1121],
  };

  scenes[1121] = {
    text: "Seemed like everybody had a rule for how a real snail oughta carry his shell.",
    cutsceneSprite: assets.cutsceneCallback2,
    keys: [],
    nextPages: [1116],
  };

  scenes[1116] = {
    text: "Somewhere in there it quit being my own. It was just something I had to get right.\n",
    cutsceneSprite: assets.cutsceneCallback2,
    keys: [],
    nextPages: [1102],
  };

  scenes[1102] = {
    text: "I began to feel like I couldn't be myself and wear the shell.\n[1] What do you mean?\n[2] Why?",
    cutsceneSprite: assets.cutsceneCallback2,
    keys: ["1", "2"],
    nextPages: [1110, 1110],
  };

  // (both choices converge here)
  scenes[1110] = {
    text: "It's hard to explain, but I guess I'd put it this way.",
    cutsceneSprite: assets.cutsceneCallback2,
    keys: [],
    nextPages: [1111],
  };

  scenes[1111] = {
    text: "It didn't fit around me anymore. I had to cast parts of who I was away just to stay inside.\n",
    cutsceneSprite: assets.cutsceneCallback2,
    keys: [],
    nextPages: [1122],
  };

  scenes[1122] = {
    text: "And right about then, somebody I trusted looked at me and said it out loud.",
    cutsceneSprite: assets.cutsceneCallback2,
    keys: [],
    nextPages: [1123],
  };

  scenes[1123] = {
    text: "'You're a slug in a shell. You really thought that would make you a snail?'",
    cutsceneSprite: assets.cutsceneCallback2,
    keys: [],
    nextPages: [1124],
  };

  scenes[1124] = {
    text: "I felt like the biggest fool alive.",
    cutsceneSprite: assets.cutsceneCallback2,
    keys: [],
    nextPages: [1125],
  };

  scenes[1125] = {
    text: "For thinking I could choose who I was in the world.",
    cutsceneSprite: assets.cutsceneCallback2,
    keys: [],
    nextPages: [],
    isEndingScene: true,
    startsCutscene: true,
    cutsceneTarget: 1200,
  };

  // scenes[1112] = {
  //   text: "But I was scared to take it off. Without it, there was nothing left to protect me.\n",
  //   cutsceneSprite: assets.cutsceneCallback2,
  //   keys: [],
  //   nextPages: [1113],
  // };

  // scenes[1113] = {
  //   text: "And yet…",
  //   cutsceneSprite: assets.cutsceneCallback2,
  //   keys: [],
  //   nextPages: [1200],
  //   isEndingScene: true,
  //   startsCutscene: true,
  //   cutsceneTarget: 1200,
  // };

  // ===== CUTSCENE 2 =====
  // Intro sequence: tony_remove_shell (once) → tony_remove_shell_after (once) → tony_ears (once) → tony_ears_after (loops, dialogue starts)

  scenes[1200] = {
    text: "I HAD to get it off me. I couldn't stand it anymore.",
    cutsceneSprite: assets.cutsceneEarsAfter,
    cutscenePreDialogueSequence: [
      assets.cutsceneRemoveShell,
      assets.cutsceneRemoveShellAfter,
      assets.cutsceneEars,
    ],
    keys: [],
    nextPages: [1201],
  };

  scenes[1201] = {
    text: "I just left it here. Didn't quite know what to do with it.",
    cutsceneSprite: assets.cutsceneEarsAfter,
    keys: [],
    nextPages: [1202],
  };

  scenes[1202] = {
    text: "Thought about throwing it off a bridge honestly.",
    cutsceneSprite: assets.cutsceneEarsAfter,
    keys: [],
    nextPages: [1203],
  };

  scenes[1203] = {
    text: "Every time I looked at it, it was like everything I wanted was sitting right there, and I couldn't have it.\n",
    cutsceneSprite: assets.cutsceneEarsAfter,
    keys: [],
    nextPages: [1204],
  };

  scenes[1204] = {
    text: "And with folks still treating me like a snail, I felt like I was making idiots out of everybody.\n",
    cutsceneSprite: assets.cutsceneEarsAfter,
    keys: [],
    nextPages: [1205],
  };

  scenes[1205] = {
    text: "I had to get away from it.",
    cutsceneSprite: assets.cutsceneEarsAfter,
    keys: [],
    nextPages: [],
    isEndingScene: true,
    endsToVNBrief: true,
    cutsceneToVNBriefTarget: 1350,
  };

  // ===== VN INTERLUDE (replaces cutscenes 3 and 4) =====

  scenes[1350] = {
    text: "Basically, I ran.",
    image: assets.shy,
    keys: [],
    nextPages: [1356],
  };

  scenes[1356] = {
    text: "More like I gave up, really.",
    image: assets.rueful,
    keys: [],
    nextPages: [1351],
  };

  scenes[1351] = {
    text: "I just wanted to do the right thing. For once.",
    image: assets.wistful,
    keys: [],
    nextPages: [1358],
  };

  scenes[1358] = {
    text: "And I tried, y'know? I gave being a slug everything I had.",
    image: assets.assured,
    keys: [],
    nextPages: [1352],
  };

  scenes[1352] = {
    text: "Nobody can say I didn't.",
    image: assets.rueful,
    keys: [],
    nextPages: [1353, 1353],
  };

  scenes[1353] = {
    text: "Regardless, when I came back…",
    image: assets.contemplative,
    keys: [],
    nextPages: [],
    isEndingScene: true,
    startsCutscene: true,
    cutsceneTarget: 1354,
  };

  // ===== CUTSCENE 5 =====

  scenes[1354] = {
    text: "It was still here. Right where I left it.",
    cutsceneSprite: assets.cutsceneReturningShell,
    keys: [],
    nextPages: [1355],
  };

  scenes[1355] = {
    text: "But it wasn't that same, suffocating shell I remembered.",
    cutsceneSprite: assets.cutsceneReturningShell,
    keys: [],
    nextPages: [1403],
  };

  scenes[1403] = {
    text: "Moss, vines, little flowers sprouting through the cracks.",
    cutsceneSprite: assets.cutsceneReturningShell,
    keys: [],
    nextPages: [1404],
  };

  scenes[1404] = {
    text: "It was teeming with life.",
    cutsceneSprite: assets.cutsceneReturningShell,
    keys: [],
    nextPages: [],
    isEndingScene: true,
    startsCutscene: true,
    cutsceneTarget: 1500,
  };

  // ===== CUTSCENE 6 =====

  scenes[1500] = {
    text: "The shell I left behind had become so much more.",
    cutsceneSprite: assets.cutsceneKneelingShell,
    keys: [],
    nextPages: [1501],
  };

  scenes[1501] = {
    text: "Until then, I wanted to forget it. Act like it never happened.",
    cutsceneSprite: assets.cutsceneKneelingShell,
    keys: [],
    nextPages: [1502],
  };

  scenes[1502] = {
    text: "But it was still part of me. And it was just... beautiful.\n[1] What happened to it?\n[2] What'd you do then?",
    cutsceneSprite: assets.cutsceneKneelingShell,
    keys: ["1", "2"],
    nextPages: [1503, 1503],
  };

  // Both choices converge here
  scenes[1503] = {
    text: "It could've just been minutes, could've been hours, I wasn't keeping track. But I just sat here.\n",
    cutsceneSprite: assets.cutsceneKneelingShell,
    keys: [],
    nextPages: [1504],
  };

  scenes[1504] = {
    text: "I was so tired of hating it. Hating myself for wanting it.",
    cutsceneSprite: assets.cutsceneKneelingShell,
    keys: [],
    nextPages: [1407],
  };

  scenes[1407] = {
    text: "I didn't want to go again.",
    cutsceneSprite: assets.cutsceneKneelingShell,
    keys: [],
    nextPages: [1408],
  };

  scenes[1408] = {
    text: "I didn't want to do anything else.",
    cutsceneSprite: assets.cutsceneKneelingShell,
    keys: [],
    nextPages: [],
    isEndingScene: true,
    startsCutscene: true,
    cutsceneTarget: 1505,
  };

  // ===== CUTSCENE 6 =====

  scenes[1505] = {
    text: "…",
    cutsceneSprite: assets.cutsceneKneelingClouds,
    keys: [],
    nextPages: [1506],
  };

  scenes[1506] = {
    text: "Eventually, though, it began to rain.",
    cutsceneSprite: assets.cutsceneKneelingClouds,
    keys: [],
    nextPages: [],
    isEndingScene: true,
    startsCutscene: true,
    cutsceneTarget: 1600,
  };

  // ===== CUTSCENE 8 =====

  scenes[1600] = {
    text: "It seemed like forever since I'd felt rain. I'd been gone so long.",
    cutsceneSprite: assets.cutsceneKneelingRain,
    keys: [],
    nextPages: [1601],
  };

  scenes[1601] = {
    text: "But it felt… nice. Really, really nice.",
    cutsceneSprite: assets.cutsceneKneelingRain,
    keys: [],
    nextPages: [1602],
  };

  scenes[1602] = {
    text: "That's when I realized all that running off, all that trying to forget…",
    cutsceneSprite: assets.cutsceneKneelingRain,
    keys: [],
    nextPages: [1603],
  };

  scenes[1603] = {
    text: "I'd been tossing out all the good parts right along with the bad.",
    cutsceneSprite: assets.cutsceneKneelingRain,
    keys: [],
    nextPages: [1604],
  };

  scenes[1604] = {
    text: "Pretty sure I threw myself out with 'em.",
    cutsceneSprite: assets.cutsceneKneelingRain,
    keys: [],
    nextPages: [],
    isEndingScene: true,
    startsCutscene: true,
    cutsceneTarget: 1605,
  };

  // ===== CUTSCENE 9 =====

  scenes[1605] = {
    text: "I didn't know if I was allowed to want any of it back.",
    cutsceneSprite: assets.cutsceneRainfall,
    keys: [],
    nextPages: [1606],
  };

  scenes[1606] = {
    text: "So I left my shell right where it was, and planted something next to it.",
    cutsceneSprite: assets.cutsceneRainfall,
    keys: [],
    nextPages: [1607],
  };

  scenes[1607] = {
    text: "Something I'd have to come back and water.",
    cutsceneSprite: assets.cutsceneRainfall,
    keys: [],
    nextPages: [1608],
  };

  scenes[1608] = {
    text: "Then I planted something else. And something else.",
    cutsceneSprite: assets.cutsceneRainfall,
    keys: [],
    nextPages: [1611],
  };

  scenes[1611] = {
    text: "And I've been coming back ever since.",
    cutsceneSprite: assets.cutsceneRainfall,
    keys: [],
    nextPages: [1612],
  };

  scenes[1612] = {
    text: "Learning about soil, light, water, growth. What it takes to live.",
    cutsceneSprite: assets.cutsceneRainfall,
    keys: [],
    nextPages: [1613],
  };

  scenes[1613] = {
    text: "Because then, maybe I can find my answer, too.",
    cutsceneSprite: assets.cutsceneRainfall,
    keys: [],
    nextPages: [],
    isEndingScene: true,
    endsToVN: true,
    cutsceneToVNTarget: 2000, // Hand off to VN mode here
  };

  // ===== ENDING SEQUENCE (SCENES 2000-2016) =====
  // Entered from cutscene 9 via endsToVN transition; isRaining = true at this point

  scenes[2000] = {
    text: "Oh! It's raining now, actually.",
    image: assets.contemplativeRain,
    keys: [],
    nextPages: [2017],
  };

  scenes[2017] = {
    text: "Funny timing.",
    image: assets.warmRain,
    keys: [],
    nextPages: [2001],
  };

  scenes[2001] = {
    text: "I guess we didn't need to water the plants today, after all...\n[1] That's okay, we had a good time!\n[2] Who cares if it was necessary?",
    image: assets.shyRain,
    keys: ["1", "2"],
    nextPages: [2002, 2002],
  };

  scenes[2002] = {
    text: "True that.",
    image: assets.happyRain,
    keys: [],
    nextPages: [2003],
  };

  scenes[2003] = {
    text: "Either way, it was great catching up with you, [PLAYER_NAME].\n[1] It's right over there, you know.\n[2] You always looked so happy in it.",
    image: assets.warmRain,
    keys: ["1", "2"],
    nextPages: [2030, 2031],
  };

  scenes[2030] = {
    text: "Yeah. I know.",
    image: assets.assuredRain,
    keys: [],
    nextPages: [2033],
  };

  scenes[2031] = {
    text: "...You remember that?",
    image: assets.shyRain,
    keys: [],
    nextPages: [2032],
  };

  scenes[2032] = {
    text: "Man. I'd started to think I made that part up.",
    image: assets.ruefulRain,
    keys: [],
    nextPages: [2033],
  };

  scenes[2033] = {
    text: "Everybody else already got their say.",
    image: assets.assuredRain,
    keys: [],
    nextPages: [2034],
  };

  scenes[2034] = {
    text: "They don't get the rest of my life, too.",
    image: assets.confidentRain,
    keys: [],
    nextPages: [2035],
  };

  scenes[2035] = {
    text: "That's my shell, and I'm gonna go put it back on right now—",
    image: assets.confidentRain,
    keys: [],
    nextPages: [2036],
  };

  scenes[2036] = {
    text: "...Oh, yeah. The birds.",
    image: assets.shyRain,
    keys: [],
    nextPages: [2037],
  };

  scenes[2037] = {
    text: "After the eggs hatch, then.",
    image: assets.smileRain,
    keys: [],
    nextPages: [2013],
  };

  // scenes[2005] = {
  //   text: "You know…",
  //   image: assets.contemplativeRain,
  //   keys: [],
  //   nextPages: [2006],
  // };

  // scenes[2006] = {
  //   text: "I was real happy when I was a snail. For a long time.",
  //   image: assets.wistfulRain,
  //   keys: [],
  //   nextPages: [2007],
  // };

  // scenes[2007] = {
  //   text: "If things were different, maybe I would've never taken the shell off. Maybe it never would've gotten heavy.\n",
  //   image: assets.ruefulRain,
  //   keys: [],
  //   nextPages: [2011],
  // };

  // scenes[2021] = {
  //   text: "But after a while, it became something less... me.",
  //   image: assets.ruefulRain,
  //   keys: [],
  //   nextPages: [2008],
  // };

  // scenes[2008] = {
  //   text: "After I ditched it, I felt ashamed for having tried something different. Really embarrassed that it didn't work out.\n",
  //   image: assets.ruefulRain,
  //   keys: [],
  //   nextPages: [2011],
  // };

  // scenes[2009] = {
  //   text: "But now, I'm just gonna be myself.",
  //   image: assets.confidentRain,
  //   keys: [],
  //   nextPages: [2010],
  // };

  // scenes[2010] = {
  //   text: "Don't get me wrong, it was all me! Even with the shell.",
  //   image: assets.happyRain,
  //   keys: [],
  //   nextPages: [2011],
  // };

  // scenes[2011] = {
  //   text: "It was lovely at first. I didn't wanna take it off.",
  //   image: assets.wistfulRain,
  //   keys: [],
  //   nextPages: [2012],
  // };

  // scenes[2012] = {
  //   text: "It wasn't a performance, or a costume, it just wasn't totally mine anymore.\n[1] You think you'll ever put it back on?\n[2] Would a different one be a better fit?",
  //   image: assets.assuredRain,
  //   keys: ["1", "2"],
  //   nextPages: [2020, 2023],
  // };

  // scenes[2020] = {
  //   text: "Maybe! If it feels right. I've been pulled in so many different directions.",
  //   image: assets.shyRain,
  //   keys: [],
  //   nextPages: [2022],
  // };

  // scenes[2023] = {
  //   text: "I dunno about different. But a shell oughta fit around you, y'know? You shouldn't have to squeeze.\n",
  //   image: assets.shyRain,
  //   keys: [],
  //   nextPages: [2024],
  // };

  // scenes[2024] = {
  //   text: "It's supposed to be a home. Just ask the birds living in mine.",
  //   image: assets.peacefulRain,
  //   keys: [],
  //   nextPages: [2022],
  // };

  // scenes[2022] = {
  //   text: "Taking it off... felt like the only survivable option at the time. I'm not sure if it was a free choice.\n",
  //   image: assets.ruefulRain,
  //   keys: [],
  //   nextPages: [2018],
  // };

  // scenes[2018] = {
  //   text: "And I haven't heard my own voice in so long...",
  //   image: assets.wistfulRain,
  //   keys: [],
  //   nextPages: [2019],
  // };

  // scenes[2019] = {
  //   text: "Wanna make sure the choice would actually stay mine this time, is all.",
  //   image: assets.assuredRain,
  //   keys: [],
  //   nextPages: [2026],
  // };

  // scenes[2026] = {
  //   text: "But the wanting part? That was always mine. I'm done being embarrassed.",
  //   image: assets.confidentRain,
  //   keys: [],
  //   nextPages: [2028],
  // };

  // scenes[2028] = {
  //   text: "Might be about time I started tending that corner of the garden, too.",
  //   image: assets.warmRain,
  //   keys: [],
  //   nextPages: [2027],
  // };

  // scenes[2027] = {
  //   text: "I've told this story a bunch of ways. First time it's ever sounded like me.",
  //   image: assets.smileRain,
  //   keys: [],
  //   nextPages: [2013],
  // };

  scenes[2013] = {
    text: "[PLAYER_NAME], thanks for hearing me out. It felt good to get that off my chest.",
    image: assets.warmRain,
    keys: [],
    nextPages: [2014],
  };

  scenes[2014] = {
    text: "This rain'll keep falling for a while. I think I'll stay out here.",
    image: assets.smileRain,
    keys: [],
    nextPages: [2015],
  };

  scenes[2015] = {
    text: "You're welcome to stick around. Or go if you need. Whatever floats your boat.",
    image: assets.smileRain,
    keys: [],
    nextPages: [2016],
  };

  scenes[2016] = {
    text: "Just take care of yourself, okay?",
    image: assets.warmRain,
    keys: [],
    nextPages: [],
    isEndingScene: true,
    isStoryEnding: true, // Triggers the two-button end screen
  };
}
