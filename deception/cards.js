/* Deception: Murder in HK — card and tile lists. A leading "*" marks a card left out of the family deck. */
window.DC_CLUES=("Apple|Alarm Clock|Ashtray|Baby Bottle|Backpack|Badge|Balloon|Bandage|Banknote|Barcode|Baseball Cap|Battery|Bell|Belt|Bicycle|Binoculars|Birthday Cake|Blanket|*Bloodstain|Blueprint|Bone|Bookmark|Boots|Bottle Cap|Bow Tie|Bracelet|Bread|Briefcase|Broken Glass|Broom|Brush|Bucket|Bus Ticket|Business Card|Butterfly|Button|Calculator|Calendar|Camera|Candle|Candy Wrapper|Car Keys|Cardboard Box|Cassette Tape|Cat Hair|Chalk|Chess Piece|Chewing Gum|Chili Pepper|Chopsticks|*Cigarette Butt|Coffee Cup|Coin|Comb|Compass|Contact Lens|Cookie|Cork|Crayon|Credit Card|Crumbs|Cufflink|Cushion|Dentures|Diary|Dice|Diploma|Dog Leash|Doll|Dragon Statue|Dumpling|Earring|Egg Shell|Envelope|Eraser|Eyeliner|Fake Mustache|Fan|Feather|Fingerprint|Fish Bone|Flash Drive|Flower Petals|Flyer|Footprint|Fortune Cookie|Game Controller|Glasses|Glove|Glitter|Gold Tooth|Graffiti|Grocery List|Guitar Pick|Hair Clip|Hairpin|Handcuffs|Hand Fan|Headphones|Hearing Aid|Helmet|Hot Sauce|Ice Cube|ID Card|Ink|Jade Pendant|Jar|Jigsaw Piece|Karaoke Ticket|Key|Lace|Lamp|Leaf|Lemon|Letter|Library Card|Lighter|Lipstick|Lock|Lottery Ticket|Love Letter|Magazine|Magnifying Glass|Mahjong Tile|Map|Mask|Matchbox|Medal|Menu|Microphone|Milk Carton|Mirror|Mittens|Mooncake|Mud|Nail Polish|Napkin|Necklace|Newspaper|Noodles|Notebook|Oil Stain|Orange Peel|Paint|Paper Clip|Paper Crane|Passport|Pawn Ticket|Pearl|Pen|Perfume|Phone|Photo|Piggy Bank|Pillow Feather|Plane Ticket|Playing Card|Postcard|Pot Plant|Puzzle Box|Raincoat|Receipt|Red Envelope|Remote Control|Ribbon|Ring|Rubber Duck|Ruler|Safety Pin|Sand|Scarf|Seashell|Sequin|Shoelace|Slipper|Soap|Sock|Soy Sauce|Sticker|Sticky Note|Stopwatch|Straw|Sunglasses|Sweat|Tea Leaves|Teddy Bear|Ticket Stub|Tie|Tissue|Toothbrush|Toothpick|Torn Page|Towel|Toy Car|Train Ticket|Trophy|Umbrella|USB Cable|Wallet|Watch|Wax|Wedding Ring|Whistle|Wig|Wine Glass|Wristband|Yarn|Zipper").split("|");
window.DC_MEANS={
 classic:("Ax|Bare Hands|Baseball Bat|Bomb|Bow and Arrow|Brick|Broken Bottle|Car Crash|Chainsaw|Chemicals|Cleaver|Crossbow|Crowbar|Dagger|Drowning|Drug Overdose|Dumbbell|Electric Shock|Exhaust Fumes|Explosion|Fall From Height|Fire|Fireworks|Frozen Fish|Frying Pan|Garden Shears|Gas Leak|Glass Shard|Golf Club|Grenade|Guillotine|Hammer|Hanging|Hot Iron|Ice Pick|Insect Swarm|Kettle Bell|Kick|Kitchen Knife|Lead Pipe|Machete|Martial Arts|Meat Hook|Mercury|Microwave|Mushrooms|Nail Gun|Nunchucks|Pillow|Pistol|Plastic Bag|Poisoned Tea|Pool Cue|Pushed Downstairs|Rat Poison|Razor Blade|Rifle|Rope|Rotten Food|Sandbag|Scalpel|Scarf|Scissors|Screwdriver|Shotgun|Shovel|Sleeping Pills|Sledgehammer|Snake|Spear|Starvation|Steel Pipe|Stone|Strangling|Sulfuric Acid|Sword|Syringe|Tainted Wine|Tie|Toolbox|Train|Trophy|Typewriter|Vase|Venomous Spider|Whip|Wire|Wrench|Wrong Medicine|Water Tank").split("|"),
 family:("Avalanche of Pillows|Banana Peel|Bad Joke|Boring Speech|Bowling Ball|Bubble Bath|Cake Explosion|Cannonball Splash|Clown Car|Coconut|Cream Pie|Cuckoo Clock|Dance-Off|Deflated Bouncy Castle|Dodgeball|Exploding Popcorn|Falling Piano|Feather Tickle|Frozen Yogurt|Garden Gnome|Giant Cookie|Glitter Bomb|Goose Chase|Grandma's Fruitcake|Hiccups|Hot Sauce|Ice Rink|Itching Powder|Jack-in-the-Box|Jelly Wobble|Karaoke Marathon|Kite String|Lava Lamp|Laughing Fit|Leaf Blower|Lego Brick|Loud Alarm|Marbles|Meteor|Mime Box|Mosquito|Mystery Meat|Noodle Slip|Pogo Stick|Pillow Fight|Piñata Stick|Pirate Plank|Pool Noodle|Prank Call|Rogue Shopping Cart|Roller Skates|Rubber Chicken|Runaway Bus|Sneeze|Snowball|Soap Bar|Sour Candy|Spicy Noodles|Squeaky Toy|Stampede|Sticky Gum|Stinky Cheese|Surprise Party|Swarm of Bees|Tickle Machine|Tidal Wave|Toy Robot|Trampoline|Tuba|Uncle's Cooking|Volcano Project|Water Balloon|Whoopee Cushion|Yo-Yo").split("|")};
window.DC_CAUSE={n:"Cause of Death",k:"cause",o:["Suffocation","Severe Injury","Loss of Blood","Illness / Disease","Poisoning","Accident"],of:["Out of Breath","Big Bump","Lots of Ketchup","Sneezing Fit","Bad Snack","Total Accident"]};
window.DC_LOCS=[
 {n:"Location of Crime",k:"loc",o:["Playground","Classroom","Dormitory","Cafeteria","Elevator","Toilet"]},
 {n:"Location of Crime",k:"loc",o:["Living Room","Bedroom","Storeroom","Bathroom","Kitchen","Balcony"]},
 {n:"Location of Crime",k:"loc",o:["Vacation Home","Park","Supermarket","School","Woods","Bank"]},
 {n:"Location of Crime",k:"loc",o:["Pub","Bookstore","Restaurant","Hotel","Hospital","Building Site"]}];
window.DC_SCENES=[
 {n:"Condition of Corpse",o:["Still Warm","Stiff","Decayed","Twisted","Curled Up","Neat"]},
 {n:"Victim's Identity",o:["Child","Young Adult","Middle-Aged","Senior","Male","Female"]},
 {n:"Murderer's Personality",o:["Arrogant","Despicable","Furious","Greedy","Forceful","Perverted"]},
 {n:"Hint on Corpse",o:["Head","Chest","Hand","Leg","Partial","All Over"]},
 {n:"Duration of Crime",o:["Instant","Brief","Gradual","Prolonged","A Few Days","Unclear"]},
 {n:"Motive of Crime",o:["Hatred","Power","Money","Love","Jealousy","Justice"]},
 {n:"Victim's Expression",o:["Peaceful","Struggling","Frightened","In Pain","Blank","Angry"]},
 {n:"Social Relationship",o:["Relatives","Friends","Colleagues","Employer / Employee","Lovers","Strangers"]},
 {n:"Victim's Clothes",o:["Neat","Untidy","Elegant","Shabby","Bizarre","Naked"]},
 {n:"Weather",o:["Sunny","Stormy","Dry","Humid","Cold","Windy"]},
 {n:"Day of Crime",o:["Weekday","Weekend","Spring","Summer","Autumn","Winter"]},
 {n:"Time of Death",o:["Dawn","Morning","Noon","Afternoon","Evening","Midnight"]},
 {n:"Trace at the Scene",o:["Fingerprint","Footprint","Bruise","Blood Stain","Body Fluid","Scar"]},
 {n:"Evidence Left Behind",o:["Natural","Artistic","Written","Synthetic","Personal","Unrelated"]},
 {n:"Sudden Incident",o:["Power Failure","Fire","Conflict","Loss of Valuables","Scream","Nothing"]},
 {n:"In Progress",o:["Entertainment","Relaxation","Assembly","Trading","Visit","Meal"]},
 {n:"Noticed by Bystander",o:["Sound","Sight","Smell","Touch","Movement","Nothing"]},
 {n:"Victim's Build",o:["Large","Thin","Tall","Short","Disfigured","Fit"]},
 {n:"General Impression",o:["Common","Creative","Fishy","Cruel","Horrible","Suspenseful"]},
 {n:"State of the Scene",o:["Bits and Pieces","Ashes","Water Damage","Cracked","Disorderly","Tidy"]},
 {n:"Size",o:["Tiny","Small","Medium","Large","Huge","Varied"]},
 {n:"Material",o:["Metal","Wood","Paper","Plastic","Glass","Fabric"]},
 {n:"Color",o:["Red","Blue","Green","White","Black","Gold"]},
 {n:"Where You'd Find It",o:["Pocket","Kitchen","Office","Outdoors","Car","Bathroom"]}];
window.DC_EVENTS=[
 {id:"ruled",n:"Ruled Out Evidence",t:"Every player except the Forensic Scientist removes one of their own Clue cards from the game. The Murderer can't remove the Key Evidence."},
 {id:"count",n:"Countdown",t:"This is now the final round. If nobody solves the crime by the end of this round, the Murderer gets away."},
 {id:"twist",n:"A Good Twist",t:"The Forensic Scientist may move one bullet that's already on a Scene tile to a different item on that tile."},
 {id:"second",n:"Second Opinion",t:"The Forensic Scientist replaces two Scene tiles this round instead of one."},
 {id:"badge",n:"Lucky Break",t:"One player who already lost their badge gets it back (the Forensic Scientist picks who, by pointing)."},
 {id:"means",n:"Ruled Out Means",t:"Every player except the Forensic Scientist removes one of their own Means cards from the game. The Murderer can't remove the Means of Murder."}];
