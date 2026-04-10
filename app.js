(() => {
    // ── Ground Truth Slot Mapping ──────────────────────────────────────
    // Extracted from the official wiki tables provided by the user.
    const ITEM_SLOTS = {
        "Advanced Alloy Hat": "head", "Advanced Alloy Armor": "neck", "Advanced Alloy Mask": "face",
        "Alloy Hat": "head", "Alloy Armor": "neck", "Alloy Mask": "face",
        "Alien Stalk": "head", "Amoeba (Head)": "head", "Friendly Amoeba": "head",
        "Amoeba (Neck)": "neck", "Amoeba (Face)": "face", "Conjoined Ameoba": "face",
        "Ancestor's Skull": "head", "Ancestor's Bones": "neck", "Ancestor's Jaw": "face",
        "Charming Baby": "head", "Freezing Baby": "neck", "Scary Baby": "face",
        "Cambion Conception": "trinket", "Fetus in a Jar": "trinket", "Weird Egg": "trinket",
        "Barbed Paw": "weapon", "Bloody Meat Hook": "weapon", "Grappling Hook": "weapon", "Hell Hook": "weapon", "Meat Hook": "weapon",
        "Barbed Hat": "head", "Crown of Horns": "head", "Barbed Necklace": "neck", "Barbed Mask": "face", "Barbed Scrap": "face",
        "Fish Hook": "trinket", "Signal Amplifier": "weapon",
        "Bionic Skull Plating": "head", "Happy Helmet": "head", "Receiver Antenna": "head", "Transmitter Antenna": "head",
        "Bionic Neck Plating": "neck", "Dirty Bionic Armor": "neck", "Frank Bolts": "neck", "Radar Dish": "neck", "Robo Arm": "neck",
        "Bionic Face Plating": "face", "Robo Fart Face": "face", "Ultra Vision 3000": "face", "Ultra Vision 3000 v1.1": "face", "Vision Plugin": "face",
        "Technology": "trinket",
        "Bone Club": "weapon", "Bunga's Bone": "weapon", "Finger Bone": "weapon", "Glowing Bone": "weapon", "Molars": "weapon", "Mysterious Bone": "weapon", "Staff of the Underworld": "weapon", "The Kandarian": "weapon",
        "Child's Skull": "head", "Cow Skull": "head", "Dino Hat": "head", "Dry Bone Helm": "head", "Skull Cap": "head",
        "Bone Necklace": "neck", "Dino Necklace": "neck", "Dry Bone Necklace": "neck",
        "Dino Mask": "face", "Dry Bone Mask": "face", "Gemstone Bones": "face", "Jawbone": "face",
        "Bone Marrow": "trinket", "Cat Rib": "trinket", "Dybbuk's Rib": "trinket", "Human Leg Bone": "trinket", "Snaggle Tooth": "trinket", "Vibrating Skull": "trinket",
        "Wish Bone": "consumable", "Bricks": "weapon", "Brick Hat": "head", "Brick Necklace": "neck", "Brick Mask": "face",
        "Butcher's Cleaver": "weapon", "Meat Cleaver": "weapon",
        "Flesh Shroud": "head", "Chef's Apron": "neck", "Hooked Necklace": "neck", "Iron Jaw": "face", "Cookbook": "trinket", "Sack o' Meat": "trinket",
        "Cactus Hat": "head", "Cactus Necklace": "neck", "Cactus Mask": "face",
        "Carapace Hat": "head", "Carapace Necklace": "neck",
        "Cardboard Hat": "head", "Cardboard Necklace": "neck", "Cardboard Mask": "face",
        "Breakfast": "trinket", "Prayer Card": "trinket", "Tarot Deck": "trinket", "The Box": "trinket",
        "Cathide Hat": "head", "Cathide Armor": "neck", "Thick Hide": "neck", "Cathide Mask": "face", "Leather Hide Mask": "face",
        "Caveman Wig": "head", "Caveman Necklace": "neck", "Caveman Eyebrows": "face", "Wooly Beard": "face",
        "Brain Chip": "head", "Ocular Chip": "head", "Spinal Chip": "neck", "Cerebral Chip": "face", "Vision Plugin": "face",
        "Anointing Oil": "weapon", "Blessed Anointing Oil": "weapon", "Holy Grail": "weapon", "The Bible": "weapon",
        "Cleric's Mitre": "head", "Crown Of Thorns": "head", "Halo": "head", "The Relic": "head",
        "Angelic Protection": "neck", "Cleric's Relic": "neck", "Crucifix": "neck", "Scapular": "neck",
        "Blessed Ashes": "face", "Cleric's Tears": "face", "Glyph of Protection": "face", "Holy Tears": "face",
        "Holy Water": "trinket", "Sacred Heart": "trinket", "Wafer": "trinket",
        "Normal Ears": "head", "Mundane Collar": "neck", "Ordinary Whiskers": "face",
        "Butterfly Knife": "weapon", "Chainsaw": "weapon", "Lighter": "weapon", "The Loner": "weapon", "The Loner Mark 2": "weapon", "Zodiac's Six Shooter": "weapon",
        "Cool Hat": "head", "Top Hat": "head", "Cool Shirt": "neck", "Leather Jacket": "neck", "Cool Glasses": "face", "Cool Rocks": "face", "Rad Glasses": "face",
        "Copycat Hat": "head", "Copycat Scarf": "neck", "Copycat Mask": "face",
        "Robotic Arm": "weapon", "Frontal Lobe Implant": "head", "Cerebellum Implant": "neck", "Miner Implant": "face", "Optic Nerve Implant": "face",
        "Debris Hat": "head", "Debris Armor": "neck", "Debris": "face", "Debris Mask": "face",
        "Book Of Belial": "weapon", "Necronomicon": "weapon", "Puzzle Box": "weapon", "Soul Claw": "weapon", "The Pact": "weapon",
        "Black Candle": "head", "Dark Friend": "neck", "Demonic Necklace": "neck", "Odd Medallion": "neck", "Demonic Mask": "face",
        "Cursed Stickman": "trinket", "Hexagram Sigil": "trinket", "Lucifer Sigil": "trinket", "My Shadow": "trinket", "Pentagram Sigil": "trinket", "Satanic Bible": "trinket", "Stickman": "trinket",
        "Dino Hat": "head", "Dino Necklace": "neck", "Dino Mask": "face", "Modeling Clay": "weapon", "Dirt Clod Hat": "head", "Dirt Clod Necklace": "neck", "Dirt Clod Mask": "face", "Mud Mask": "face", "Scorched Earth": "trinket",
        "Black Mushroom": "weapon", "Purple Mushroom": "weapon", "Rain Staff": "weapon", "Red Mushroom": "weapon",
        "Mushroom Hat": "head", "Ring of Mushrooms": "neck", "Greenman Mask": "face",
        "Bag of Seeds": "trinket", "Druid's Whistle": "trinket", "Feed Bag": "trinket", "Friendship Bracelet": "trinket", "Spotted Mushroom": "trinket", "Tiny Cage": "trinket", "Whistle": "trinket",
        "Mushrooms": "consumable", "Elite Alloy Hat": "head", "Elite Alloy Armor": "neck", "Elite Alloy Mask": "face",
        "Mini Jetpack": "weapon", "Odd Remote": "weapon", "Rainbow Remote": "weapon", "Tesla Cannon": "weapon",
        "Chaos Controller": "head", "Chaos Device": "head", "Experimental Treatment (Head)": "head",
        "Experimental Treatment (Neck)": "neck", "Disorder Decoder": "face", "Experimental Treatment (Face)": "face", "Experimental Treatment (Quest)": "face",
        "Teleport!": "trinket", "Experiment X": "consumable", "Bucket of Lard": "weapon", "Fatty Hat": "head", "Blubber": "neck", "Fatty Necklace": "neck", "Gobbler": "neck", "Fatty Mask": "face",
        "Feather Darts": "weapon", "Feathered Wing": "weapon", "Feathered Cap": "head", "Phoenix Hat": "head", "Feathered Necklace": "neck", "Phoenix Necklace": "neck", "Raven Feather": "neck", "Feathered Mask": "face", "Feathered Veil": "face", "Phoenix Mask": "face",
        "Angel Wing": "trinket", "Bird Head": "trinket", "Feather": "trinket", "Dead Hummingbird": "consumable",
        "Alluring Doodie": "head", "Bird Poop": "head", "Crown of Feculence": "head", "Fecal Hood": "head",
        "Colostomy Bag": "neck", "Fecal Necklace": "neck", "Mega Poop": "neck", "Zaratana's Turd": "neck",
        "Doodie Mask": "face", "Fecal Mask": "face", "Enchanting Poop": "trinket", "Petrified Poop": "trinket",
        "Battle Axe": "weapon", "Grip Trainer": "weapon", "Heavy Mace": "weapon", "Fighter's Helm": "head", "Medieval Helmet": "head", "Boxing Charm": "neck", "Fighter's Shoulder Pad": "neck", "Fighter's Scar": "face", "Brass Knuckles": "trinket", "Rage Juice": "trinket", "Steroids": "trinket",
        "Fire Flower": "weapon", "Flower Mix": "weapon", "Flower Hat": "head", "Flower Necklace": "neck", "Flower": "face", "Flower Mask": "face", "Nightshade": "trinket",
        "Fly Hat": "head", "Fly Carapace": "neck", "Fly Mask": "face", "Tina's Best Friend": "face", "Fly Larva": "trinket",
        "Dry Ice": "weapon", "Ice Cubes": "weapon", "Frozen Hat": "head", "Frozen Necklace": "neck", "Frozen Mask": "face", "Liquid Nitrogen": "trinket", "Ring of Frost": "trinket",
        "Geode": "weapon", "Gemstone Crown": "head", "Jewel of Drog": "head", "Meek Stone": "neck", "Quartz Necklace": "neck", "Gemstone Mask": "face", "Rhinestone Stickers": "face", "Neverstone": "trinket",
        "Leather Hood": "head", "Leather Collar": "neck", "Ball Gag": "face", "Horse Blinders": "face", "Muzzle": "face", "Pins and Needles": "face", "Recycled Ball Gag": "face", "Cat o' Nine Tails": "trinket",
        "The Mind": "head", "The Soul": "neck", "The Body": "face", "Head Grub": "head", "Neck Grub": "neck", "Face Grub": "face",
        "Bag Of Chum": "weapon", "Chum Bucket": "weapon", "Tina's Larynx": "weapon",
        "Boris' Brain": "head", "Brain In A Jar": "head", "Leaky Brain": "head", "Liver": "head", "Rotten Guts": "head",
        "Heart": "neck", "Stomach": "neck", "Guillotina's Head": "face", "Intestines": "face",
        "Blinking Eyeball": "trinket", "Chupacabra Tongue": "trinket", "Gorgon's Eye": "trinket", "Human Brain": "trinket", "Human Eye": "trinket", "Human Heart": "trinket", "Rat Heart": "trinket", "Small Eye": "trinket",
        "Eyeball": "consumable", "Gizzard": "consumable", "Tie Dye Bandana": "head", "Peace Symbol": "neck", "Peace Symbol Face Paint": "face",
        "Human Scalp": "head", "A Friends Foot": "neck", "Human Hide": "neck", "Lucky Toe": "neck", "Polyp": "neck",
        "Fart Face": "face", "Flesh Kid": "face", "Human Face": "face",
        "Empty Sack": "trinket", "Human Foot": "trinket", "Human Hand": "trinket", "Human Head": "trinket", "Human Heart": "trinket", "Human Toe": "trinket",
        "Big Toe (Consumable)": "consumable", "Arrow of Infinity": "weapon", "Bear Traps": "weapon", "Bloody Bear Traps": "weapon", "Hunter's Cap": "head", "Hunter's Quiver": "neck", "Hunter's Monocle": "face", "Feed Bag": "trinket", "Hunter's Flute": "trinket", "Whistle": "trinket",
        "Cat Paw": "weapon", "Extra Limb": "weapon", "Conjoined Eye": "head", "Crown of Chaos": "head", "Hybrid Hat": "head", "Hybrid Necklace": "neck", "Eye Of God": "face", "Hybrid Mask": "face", "Third Eye": "face",
        "Jank Alloy Armor": "head", "Jank Alloy Hat": "neck", "Jank Alloy Mask": "face", "Toy Gun": "weapon", "Cap and Bells": "head", "Jester Cap": "head", "Ruffle": "neck", "Bozo": "face", "Clown Makeup": "face", "Metronome": "trinket", "Ninny Stick": "trinket", "Joker Card": "consumable",
        "Pipe": "weapon", "Railroad Spikes": "weapon", "Frying Pan": "head", "Lead Helmet": "head", "Lead Shoulder Pads": "neck", "Bear Trap Mask": "face", "Infamous Mask": "face", "Lead Mask": "face", "Dumbbell": "trinket", "Weight": "trinket",
        "Leafy Hat": "head", "Brambles": "neck", "Leafy Necklace": "neck", "Greenman Mask": "face", "Leafy Mask": "face", "Lucky Clover": "face",
        "Leather Cap": "head", "Nightmare Hat": "head", "Snakeskin Hat": "head", "Chub's Collar": "neck", "Fanny Pack": "neck", "Leather Choker": "neck", "Leather Jacket": "neck", "Nubs Collar": "neck",
        "Leather Mask": "face", "Old Shoe": "trinket", "Putrid Leech": "head", "Leech Necklace": "neck", "Mama Leech": "neck", "Leech Brood": "face", "Jar of Leeches": "trinket",
        "Lucky Hat": "head", "Furry Dice": "neck", "Lucky Horseshoe": "neck", "Lucky Toe": "neck", "Lucky Twine": "neck", "White Rabbit Paw": "neck", "Lucky Coin": "trinket", "Lucky Coin Purse": "trinket", "Lucky Penny": "trinket",
        "Staff of Flame": "weapon", "Mage's Hat": "head", "Mage's Scarf": "neck", "Mage's Robe": "face", "Spell Book": "trinket",
        "Hitler's Toupe": "head", "Man's Hairpiece": "head", "Man's Tie": "neck", "Hitler's Mustache": "face", "Man's Glasses": "face", "Miner's Beard": "face", "Mustache": "face",
        "Bag o' Meat": "weapon", "Meat Bomb": "weapon", "Throbbing Gristle": "weapon", "Red Cap": "head", "Pound of Flesh": "neck", "Crimson Mask": "face", "Meat Cube": "trinket", "Rotten Meat": "consumable",
        "Medic Hat": "head", "Medical Hat": "head", "Medical Necklace": "neck", "Morphine Drip": "neck", "Scrubs": "neck", "Face Covering": "face", "Medical Mask": "face", "Empty Syringe": "trinket", "Ipecac": "trinket",
        "Golden Pickaxe": "weapon", "Pickaxe": "weapon", "Miner Hat": "head", "Miner Pack": "neck", "Miner Implant": "face", "Miner Mask": "face",
        "Burning Coals": "weapon", "Scalding Orb": "weapon", "Molten Hat": "head", "Molten Necklace": "neck", "Molten Mask": "face", "Ember": "trinket",
        "Bo": "weapon", "Head Brand": "head", "Prayer Beads": "neck", "Face Brand": "face", "Empty Hand": "trinket",
        "Mom's Knife": "weapon", "Mom's Toenail": "weapon", "Mother's Hat": "head", "Mother's Necklace": "neck", "Mother's Teeth": "neck", "Lil' Tumor": "face", "Mother's Mask": "face", "Cancer": "trinket", "Coin Purse": "trinket", "Mom's Ring": "trinket", "Mother's Love": "trinket",
        "Head Wrap": "head", "Healing Gauze": "neck", "Neck Wrap": "neck", "Face Wrap": "face",
        "Necronomicon": "weapon", "Crown of Pestilence": "head", "Emo Wig": "head", "Spider Baby": "head", "Spider Hat": "head", "Death Mask": "face", "Muertos Mask": "face", "Charon's Obol": "trinket",
        "Grappling Hook": "weapon", "Jitte": "weapon", "Zukin": "head", "Obi": "neck", "Fukumen": "face", "Ninja Bandana": "face",
        "Nurse Hat": "head", "Nurse Necklace": "neck", "Bandage": "face", "Bandages": "face", "Nurse Mask": "face", "Ball of Bandages": "trinket", "Super Bandage": "consumable",
        "Glowing Black Shard": "weapon", "Black Shard": "weapon", "Obsidian Chunk": "weapon", "Obelisk Helmet": "head", "Obelisk Pauldrons": "neck", "Obelisk Jewel": "face",
        "Anarchist Cookbook": "weapon", "Crisp Paper": "weapon", "Pinwheel": "weapon", "Textbook": "weapon", "Dunce Cap": "head", "Paper Hat": "head", "Paper Rags": "head", "Paper Shoulder Pads": "neck", "Angry Face": "face", "Happy Face": "face", "Paper Mask": "face", "Book": "trinket", "Hot Lunch": "trinket", "Bullseye": "consumable",
        "Angry Worm": "head", "Bean Parasite": "head", "Best Bud": "head", "Brain Maggot": "head", "Cordyceps": "head", "Malaria": "head", "Naegleria Fowleri": "head", "Heal Worm": "neck", "Pinworm": "neck", "The Tick": "neck", "Cymothoa Exigua": "face", "Eye Worm": "face", "Ringworm": "face", "Scabies": "face", "Soul Sucker": "face",
        "Phoenix Hat": "head", "Phoenix Necklace": "neck", "Phoenix Mask": "face", "Small Meteor": "weapon", "Asteroid": "head", "Mini Moon": "head", "Asteroid Belt": "neck", "Stone Orbit": "neck", "Tiny Planet": "face", "Large Meteor": "trinket",
        "Blackjack": "weapon", "Prowler's Cap": "head", "Prowler's Vial": "neck", "Prowler's Mask": "face", "Bent Spoon": "weapon", "Tinfoil Hat": "head", "Diviner's Cloth": "neck", "Mystic Eye": "face", "Third Eye": "face", "Spoon Bender": "trinket",
        "Demon Core": "weapon", "Irradiated Object": "weapon", "Mini Nuke": "weapon", "Nuclear Gun": "weapon", "Nuclear Knife (Glowing)": "weapon", "Nuclear Knife": "weapon", "Uranium Rod": "weapon", "Radioactive Hat": "head", "Toxic Canister": "head", "Nuke": "neck", "Radioactive Necklace": "neck", "Radioactive Mask": "face", "Jar of Radiated Blood": "trinket", "Jar of Radiation": "trinket", "Jar Of Chaos": "consumable",
        "Ether Soaked Rag": "weapon", "Death Shroud": "head", "Rag Hood": "head", "Rags": "neck", "Zodiacs Poncho": "neck", "Mystical Blindfold": "face", "Rag Mask": "face",
        "Rat Bomb": "weapon", "Rat Hat": "head", "Rat Necklace": "neck", "Hybrid Mask": "face", "Rat Mask": "face", "Petrified Pinky": "trinket", "Rat Bezoar": "trinket", "Rat Heart": "trinket", "Rat Tail": "trinket",
        "Garbage": "weapon", "Recycled Hat": "head", "Recycled Necklace": "neck", "Recycled Ball Gag": "face", "Recycled Mask": "face",
        "Bag of Rocks": "weapon", "Rocks": "weapon", "Slag Might": "weapon", "Whetstone": "weapon", "Big Rock Hat": "head", "Rock Hat": "head", "Rocky Hat": "head", "Stone Helmet": "head", "Big Rock Necklace": "neck", "Cinder Block": "neck", "Rock Necklace": "neck", "Rocky Necklace": "neck", "Tombstone": "neck", "Zaratana's Turd": "neck", "Big Rock Mask": "face", "Cool Rocks": "face", "Rock Mask": "face", "Rocky Mask": "face", "Gorgon's Eye": "trinket", "Heavy Rock": "trinket", "Me Stone": "trinket", "Mind Stone": "trinket", "Mundane Stone": "trinket", "Neverstone": "trinket", "Petrified Pinky": "trinket", "Petrified Poop": "trinket", "Skill Stone": "trinket", "Suck Stone": "trinket", "Tiny Pebble": "trinket",
        "Rotten Guts": "head", "Rotten Meat Hat": "head", "Fish Necklace": "neck", "Rotten Meat Armor": "neck", "Rotten Meat Mask": "face",
        "Old Hose": "weapon", "Rubber Bat": "weapon", "Rubber Fist": "weapon", "Rubber Hat": "head", "Tire": "neck", "Rubber Band": "face", "Rubber Mask": "face", "Rubber Cement": "trinket",
        "Rune of Jera": "head", "Rune of Perthro": "neck", "Small Rune": "neck", "Rune of Hagalaz": "face",
        "Big Spring": "weapon", "Head Spring": "head", "Scrap Metal Hat": "head", "Scrapper's Hat": "head", "Spare Parts": "head", "Tinfoil Hat": "head", "Scrap Metal Armor": "neck", "Tattered Scrap": "neck", "Barbed Scrap": "face", "Debris": "face", "Scrap Metal Mask": "face", "Scrapper's Mask": "face", "Metal Plate": "trinket", "Pull Tab": "trinket", "Scrap Bag": "trinket", "Spring": "trinket",
        "Slimy Hat": "head", "Slimy Necklace": "neck", "Slimy Mask": "face", "Glue": "trinket",
        "Sludge Hat": "head", "Sludge Necklace": "neck", "Sludge Mask": "face",
        "Alien Blaster": "weapon", "Alien Tech": "weapon", "Mega Alien Blaster": "weapon", "Probe": "weapon", "Tractor Beam": "weapon", "Space Antenna": "head", "Extra Set of Eyes": "neck", "Radar Dish": "neck", "Space Boosters": "neck", "Space Helmet": "face", "Libra": "trinket", "Vibrating Skull": "trinket",
        "Steven (Weapon 1)": "weapon", "Steven (Weapon 2)": "weapon", "Steven's Bag of Rocks": "weapon", "Steven's Bottle": "weapon", "Steven's Gristle": "weapon", "Steven (Head Armor 1)": "head", "Steven (Head Armor 2)": "head", "Steven's Hat": "head", "Steven's Helmet": "head", "Steven (Neck Armor 1)": "neck", "Steven (Neck Armor 2)": "neck", "Steven's Friend": "neck", "Steven's Gobbler": "neck", "Steven (Face Armor 1)": "face", "Steven (Face Armor 2)": "face", "Steven's Fart Face": "face", "Steven's Mustache": "face", "Steven (Trinket 1)": "trinket", "Steven (Trinket 2)": "trinket", "Steven Marrow": "trinket", "Steven Stone": "trinket", "The boX": "trinket", "the box": "trinket", "Steven (Consumable 1)": "consumable", "Steven (Consumable 2)": "consumable",
        "Bag o' Glitter": "weapon", "Stunning Haircut": "head", "Stunning Chain": "neck", "Stunning Beard": "face",
        "Mjolnir": "weapon", "USA Shield": "weapon", "Superhero Hat": "head", "Superhero Cape": "neck", "Superhero Mask": "face",
        "Survivalist Hat": "head", "Backpack": "neck", "Fanny Pack": "neck", "Scrapper's Backpack": "neck", "Survivalist's Gaiter": "neck", "Survivalist's Mask": "face",
        "Girder": "weapon", "Tank's Helmet": "head", "Tank's Pads": "neck", "Tank's Tattoo": "face", "Tank Juice": "trinket", "Tank Toy": "trinket",
        "Head Tentacle": "head", "Back Tentacles": "neck", "Face Tentacle": "face",
        "Laced Needle": "weapon", "Les Toxin": "weapon", "Thief's Hood": "head", "Thief's Cloak": "neck", "Bandit Mask": "face", "Thief's Tattoo": "face", "Lucky Coin Purse": "trinket",
        "Thrumming Circlet": "head", "Thrumming Charm": "neck", "Thrumming Spectacles": "face",
        "Ball-Peen Hammer": "weapon", "Deathbot": "weapon", "Scrapper's Hat": "head", "Spare Parts": "head", "Scrapper's Backpack": "neck", "Tattered Scrap": "neck", "Iron Jaw": "face", "Scrapper's Mask": "face", "Fireworks": "trinket", "Scrap Bag": "trinket", "Tinker Tools": "trinket", "Tool Box": "trinket",
        "Protection Transmitter": "head", "Damage Transmitter": "neck", "Energy Transmitter": "face",
        "Twine Hat": "head", "Boxing Charm": "neck", "Fish Necklace": "neck", "Large Shark Tooth": "neck", "Ring of Mushrooms": "neck", "Two of Spades": "neck", "Twine Armor": "neck", "Twine Mask": "face", "Ball of Yarn": "trinket", "Dream Catcher": "trinket",
        "The Loner Mark 2": "weapon", "Broken Mirror (Head Armor)": "head", "Rusting Helmet": "head", "Used Hat": "head", "Used Princess Hat": "head", "Colostomy Bag": "neck", "Crusty Sock": "neck", "Used Shirt": "neck", "Attractive Hair Clip": "face", "Used Glasses": "face", "Broken Mirror (Trinket)": "trinket", "Pyrophina's Collar": "trinket", "Video Game Cart": "trinket", "Zaratana's Collar": "trinket",
        "Veiny Hat": "head", "Veiny Necklace": "neck", "Veiny Mask": "face",
        "Witch's Hat": "head", "Witch's Cape": "neck", "Witch's Nose": "face",
        "Big Stick": "weapon", "Biggest Stick": "weapon", "Bloody Stick": "weapon", "Bo": "weapon", "Crossbow": "weapon", "Johnny's Stool": "weapon", "Lil' Slugger": "weapon", "Log": "weapon", "Nail Board": "weapon", "Rain Staff": "weapon", "Slingshot": "weapon", "Spring Board": "weapon", "Stick": "weapon",
        "Oak Helmet": "head", "Splintered Crown": "head", "Wood Hat": "head", "Broken Window": "neck", "Coffin Armor": "neck", "Wood Shoulder Pads": "neck", "Wood Mask": "face", "Cursed Stickman": "trinket", "Stickman": "trinket", "The bOx": "trinket",
        "Mammoth Tusk": "weapon", "Pale Sabertooth Pelt": "head", "Sabertooth Hat": "head", "Sabertooth Pelt": "neck", "Wooly Beard": "face"
    };

    const SLOT_LABELS = {
        weapon: '⚔ Weapon', head: '🎩 Head', neck: '🧥 Neck',
        face: '😷 Face', trinket: '💎 Trinket', consumable: '🧪 Use', quest: '❓ Quest'
    };

    const SET_SLOT_ORDER = ['weapon', 'head', 'neck', 'face', 'trinket']; // trinket includes consumable
    const SET_SLOT_ICONS = { weapon: '⚔', head: '🎩', neck: '🧥', face: '😷', trinket: '💎' };

    function detectSlot(name) {
        return (ITEM_SLOTS[name] || 'trinket').toLowerCase();
    }

    // ── Build unique item list ─────────────────────────────────────────
    const allItemsSet = new Set();
    for (const set of SETS_DATA) {
        for (const item of set.items) allItemsSet.add(item);
    }
    const ALL_ITEMS = [...allItemsSet].sort((a, b) => a.localeCompare(b));

    // Inverse mapping for "info" feature
    const ITEM_TO_SETS = {};
    for (const set of SETS_DATA) {
        for (const item of set.items) {
            if (!ITEM_TO_SETS[item]) ITEM_TO_SETS[item] = [];
            ITEM_TO_SETS[item].push(set.name);
        }
    }

    // ── State ──────────────────────────────────────────────────────────
    const selected = new Set(JSON.parse(localStorage.getItem('mewgenics_owned') || '[]'));
    let setsOpen = false;
    let currentFilter = 'all'; // 'all', 'selected', 'hide'
    let currentSort = 'alpha'; // 'alpha', 'type'

    const SLOT_SORT_ORDER = ['weapon', 'head', 'neck', 'face', 'trinket', 'consumable', 'quest'];

    // ── DOM refs ───────────────────────────────────────────────────────
    const itemsGrid = document.getElementById('itemsGrid');
    const setsSummary = document.getElementById('setsSummary');
    const setsSectionToggle = document.getElementById('setsSectionToggle');
    const setsToggleIcon = document.getElementById('setsToggleIcon');
    const setsBody = document.getElementById('setsBody');
    const searchInput = document.getElementById('searchInput');
    const clearSearch = document.getElementById('clearSearch');
    const btnSelectFiltered = document.getElementById('btnSelectFiltered');
    const btnClearFiltered = document.getElementById('btnClearFiltered');
    const elSelCount = document.getElementById('selectedCount');
    const elComplete = document.getElementById('completedSets');
    const elNear = document.getElementById('nearSets');

    // Filter Buttons
    const btnFilterAll = document.getElementById('btnFilterAll');
    const btnFilterSelected = document.getElementById('btnFilterSelected');
    const btnFilterHide = document.getElementById('btnFilterHide');

    // Sort Selector
    const sortSelector = document.getElementById('sortSelector');

    // ── Sets section toggle ────────────────────────────────────────────
    setsSectionToggle.addEventListener('click', () => {
        setsOpen = !setsOpen;
        setsBody.hidden = !setsOpen;
        setsToggleIcon.textContent = setsOpen ? '▼ Hide' : '▶ Show';
    });

    // ── Render all items ───────────────────────────────────────────────
    const itemBtns = {};

    function renderItems() {
        itemsGrid.innerHTML = '';

        const sortedItems = [...ALL_ITEMS].sort((a, b) => {
            if (currentSort === 'type') {
                const sA = detectSlot(a);
                const sB = detectSlot(b);
                const diff = SLOT_SORT_ORDER.indexOf(sA) - SLOT_SORT_ORDER.indexOf(sB);
                if (diff !== 0) return diff;
            }
            return a.localeCompare(b);
        });

        for (const name of sortedItems) {
            const slot = detectSlot(name);
            const slotLabel = SLOT_LABELS[slot] || slot;

            const btn = document.createElement('button');
            btn.className = 'item-btn' + (selected.has(name) ? ' selected' : '');
            btn.dataset.item = name;

            const top = document.createElement('div');
            top.className = 'item-top';

            const check = document.createElement('span');
            check.className = 'item-check';

            const label = document.createElement('span');
            label.className = 'item-name';
            label.textContent = name;

            const infoBtn = document.createElement('span');
            infoBtn.className = 'item-info-btn';
            infoBtn.innerHTML = 'ⓘ';
            infoBtn.title = "View Sets";

            infoBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                showItemInfo(name, infoBtn);
            });

            top.appendChild(check);
            top.appendChild(label);
            top.appendChild(infoBtn);

            const chip = document.createElement('span');
            chip.className = `slot-chip slot-${slot}`;
            chip.textContent = slotLabel;

            btn.appendChild(top);
            btn.appendChild(chip);
            btn.addEventListener('click', () => toggleItem(name, btn));
            itemsGrid.appendChild(btn);
            itemBtns[name] = btn;
        }
    }

    // ── Item Information Popup ─────────────────────────────────────────
    let currentInfoPopup = null;

    function showItemInfo(name, anchor) {
        if (currentInfoPopup) currentInfoPopup.remove();

        const sets = ITEM_TO_SETS[name] || [];
        const popup = document.createElement('div');
        popup.className = 'item-info-popup';

        let setsHtml = sets.length > 0
            ? sets.map(s => `<div class="popup-set-name">${s}</div>`).join('')
            : '<div class="popup-empty">No sets</div>';

        popup.innerHTML = `
            <div class="popup-title">Part of Sets:</div>
            ${setsHtml}
        `;

        document.body.appendChild(popup);

        const rect = anchor.getBoundingClientRect();
        popup.style.top = (rect.bottom + window.scrollY + 5) + 'px';
        popup.style.left = (rect.left + window.scrollX - 50) + 'px';

        currentInfoPopup = popup;

        // Close on click outside
        const close = (e) => {
            if (!popup.contains(e.target) && e.target !== anchor) {
                popup.remove();
                document.removeEventListener('click', close);
                currentInfoPopup = null;
            }
        };
        setTimeout(() => document.addEventListener('click', close), 10);
    }

    // ── Render all set cards ───────────────────────────────────────────
    const setCards = {};

    function renderSets() {
        setsSummary.innerHTML = '';
        for (const set of SETS_DATA) {
            const card = document.createElement('div');
            card.className = 'set-card';
            card.dataset.set = set.name;

            card.innerHTML = `
        <div class="set-card-header">
          <span class="set-name">${set.name}</span>
          <span class="set-badge"></span>
        </div>
        <div class="set-slots"></div>
        <div class="set-bonus">${set.bonus}</div>
        <div class="progress-wrap">
          <div class="progress-bar"><div class="progress-fill" style="width:0%"></div></div>
          <span class="progress-label">0/${set.items.length}</span>
        </div>
        <div class="set-items-list"></div>
      `;

            card.addEventListener('click', () => card.classList.toggle('expanded'));
            setsSummary.appendChild(card);
            setCards[set.name] = card;
        }
    }

    // ── Toggle item ────────────────────────────────────────────────────
    function toggleItem(name, btn) {
        if (selected.has(name)) {
            selected.delete(name);
            btn.classList.remove('selected');
        } else {
            selected.add(name);
            btn.classList.add('selected');
        }
        save();
        updateAll();

        // If filter is 'selected', we might need to hide the item if unselected
        if (currentFilter === 'selected') applySearch();
    }

    // ── Update set progress ────────────────────────────────────────────
    function updateAll() {
        let completedCount = 0;
        let nearCount = 0;

        for (const set of SETS_DATA) {
            const card = setCards[set.name];
            const itemsInSet = set.items;

            // Map items to slots and check filled state
            const slotItems = {
                weapon: [], head: [], neck: [], face: [], trinket: []
            };

            itemsInSet.forEach(i => {
                let s = detectSlot(i);
                if (s === 'consumable') s = 'trinket';
                if (slotItems[s]) slotItems[s].push(i);
            });

            const uniqueSlotsFilled = SET_SLOT_ORDER.filter(s =>
                slotItems[s].some(i => selected.has(i))
            ).length;

            const isComplete = uniqueSlotsFilled >= 3;
            const isNear = !isComplete && uniqueSlotsFilled >= 1;

            if (isComplete) completedCount++;
            else if (isNear) nearCount++;

            card.classList.remove('complete', 'near');
            if (isComplete) card.classList.add('complete');
            else if (isNear) card.classList.add('near');

            const badge = card.querySelector('.set-badge');
            if (isComplete) {
                badge.textContent = '✓ COMPLETE';
                badge.className = 'set-badge badge-complete';
            }
            else {
                badge.textContent = `${uniqueSlotsFilled}/3 Slots`;
                badge.className = isNear ? 'set-badge badge-near' : 'set-badge badge-missing';
            }

            // Progress bar reflects slots filled vs 3 target
            const progressPct = Math.min((uniqueSlotsFilled / 3) * 100, 100);
            card.querySelector('.progress-fill').style.width = progressPct + '%';
            card.querySelector('.progress-label').textContent = `${uniqueSlotsFilled}/3`;

            // Render Slot Indicators
            const slotsContainer = card.querySelector('.set-slots');
            slotsContainer.innerHTML = '';

            SET_SLOT_ORDER.forEach(slotType => {
                const indicator = document.createElement('div');
                indicator.className = 'slot-indicator';
                indicator.textContent = SET_SLOT_ICONS[slotType];
                const labelSuffix = slotType === 'trinket' ? '/Consumable' : '';
                indicator.dataset.slotName = slotType.charAt(0).toUpperCase() + slotType.slice(1) + labelSuffix;

                const itemsForThisSlot = slotItems[slotType];
                if (itemsForThisSlot.length > 0) {
                    const hasOwned = itemsForThisSlot.some(i => selected.has(i));
                    if (hasOwned) indicator.classList.add('filled');
                    indicator.style.visibility = 'visible';
                } else {
                    indicator.style.opacity = '0.05';
                    indicator.style.filter = 'grayscale(1)';
                }
                slotsContainer.appendChild(indicator);
            });

            // Expanded view: group by slot
            const list = card.querySelector('.set-items-list');
            list.innerHTML = '';

            SET_SLOT_ORDER.forEach(slotType => {
                const items = slotItems[slotType];
                if (items.length > 0) {
                    const group = document.createElement('div');
                    group.className = 'set-item-slot-group';

                    const header = document.createElement('div');
                    header.className = 'set-item-slot-header';
                    const slotText = slotType === 'trinket' ? 'Trinket / Use' : slotType.charAt(0).toUpperCase() + slotType.slice(1);
                    header.textContent = slotText;
                    group.appendChild(header);

                    items.forEach(i => {
                        const row = document.createElement('div');
                        row.className = 'set-item-row' + (selected.has(i) ? ' owned' : '');
                        row.innerHTML = `<span class="set-item-dot"></span><span>${i}</span>`;
                        group.appendChild(row);
                    });
                    list.appendChild(group);
                }
            });
        }

        // Re-sort: complete → near → none
        const allCards = [...setsSummary.querySelectorAll('.set-card:not(.hidden)')];
        allCards.sort((a, b) => {
            const score = el => el.classList.contains('complete') ? 0 : el.classList.contains('near') ? 1 : 2;
            return score(a) - score(b);
        });
        allCards.forEach(c => setsSummary.appendChild(c));

        elSelCount.textContent = `${selected.size} item${selected.size !== 1 ? 's' : ''} selected`;
        elComplete.textContent = `${completedCount} set${completedCount !== 1 ? 's' : ''} complete`;
        elNear.textContent = `${nearCount} set${nearCount !== 1 ? 's' : ''} near completion`;

        // Auto-open sets panel when there's progress
        if (!setsOpen && (completedCount > 0 || nearCount > 0)) {
            setsOpen = true;
            setsBody.hidden = false;
            setsToggleIcon.textContent = '▼ Hide';
        }
    }

    // ── Search & Filter ────────────────────────────────────────────────
    searchInput.addEventListener('input', applySearch);
    clearSearch.addEventListener('click', () => { searchInput.value = ''; applySearch(); });

    btnFilterAll.addEventListener('click', () => { currentFilter = 'all'; updateFilterUI(); applySearch(); });
    btnFilterSelected.addEventListener('click', () => { currentFilter = 'selected'; updateFilterUI(); applySearch(); });
    btnFilterHide.addEventListener('click', () => { currentFilter = 'hide'; updateFilterUI(); applySearch(); });

    sortSelector.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderItems();
        applySearch();
    });

    function updateFilterUI() {
        [btnFilterAll, btnFilterSelected, btnFilterHide].forEach(btn => btn.classList.remove('active'));
        if (currentFilter === 'all') btnFilterAll.classList.add('active');
        else if (currentFilter === 'selected') btnFilterSelected.classList.add('active');
        else if (currentFilter === 'hide') btnFilterHide.classList.add('active');
    }

    function applySearch() {
        const q = searchInput.value.trim().toLowerCase();

        // Items Grid filtering
        for (const [name, btn] of Object.entries(itemBtns)) {
            let visible = true;

            // Filter logic
            if (currentFilter === 'hide') {
                visible = false;
            } else if (currentFilter === 'selected') {
                visible = selected.has(name);
            }

            // Search logic
            if (visible && q.length > 0) {
                visible = name.toLowerCase().includes(q);
            }

            btn.classList.toggle('hidden', !visible);
        }

        // Sets Summary filtering
        for (const set of SETS_DATA) {
            const card = setCards[set.name];
            const match = !q || set.name.toLowerCase().includes(q) || set.items.some(i => i.toLowerCase().includes(q));
            card.classList.toggle('hidden', !match);
        }

        // Re-sort after potential changes in visibility
        const allCards = [...setsSummary.querySelectorAll('.set-card:not(.hidden)')];
        allCards.sort((a, b) => {
            const score = el => el.classList.contains('complete') ? 0 : el.classList.contains('near') ? 1 : 2;
            return score(a) - score(b);
        });
        allCards.forEach(c => setsSummary.appendChild(c));
    }

    // ── Select/Clear Filtered ──────────────────────────────────────────
    btnSelectFiltered.addEventListener('click', () => {
        for (const [name, btn] of Object.entries(itemBtns)) {
            if (!btn.classList.contains('hidden')) { selected.add(name); btn.classList.add('selected'); }
        }
        save(); updateAll();
    });

    btnClearFiltered.addEventListener('click', () => {
        for (const [name, btn] of Object.entries(itemBtns)) {
            if (!btn.classList.contains('hidden')) { selected.delete(name); btn.classList.remove('selected'); }
        }
        save(); updateAll();
    });

    // ── Persist ────────────────────────────────────────────────────────
    function save() { localStorage.setItem('mewgenics_owned', JSON.stringify([...selected])); }

    // ── Init ───────────────────────────────────────────────────────────
    renderItems();
    renderSets();
    updateAll();
})();
