// Question bank. Edit freely: the game reads whatever is here.

// Round 1. Back to back: hand up if the answer is you.
const WHO = [
"Who snores louder?","Who would get lost even with the sat nav on?","Who said “I love you” first?","Who takes longer to get ready?",
"Who apologises first after a row?","Who steals the duvet?","Who is the worse driver?","Who is the worse back-seat driver?",
"Who would survive longer on a desert island?","Who spends more and calls it “an investment”?","Who falls asleep first during a film?","Who is more likely to cry at an advert?",
"Who made the first move?","Who is worse when they have a cold?","Who loads the dishwasher properly?","Who says “five minutes” and means forty?",
"Who would eat the last mince pie and deny it?","Who is the better kisser?","Who has the more embarrassing dance moves?","Who has more clothes they never wear?",
"Who talks more during a film?","Who is more likely to be asleep before midnight tonight?","Who is more likely to befriend a stranger in a queue?","Who is grumpier before the first coffee?",
"Who is more likely to send a message to the wrong person?","Who flirts to get a free drink?","Who had the worse haircut when you met?","Who is always too cold, or too hot, and says so?",
"Who hogs the remote?","Who would win an arm wrestle?","Who leaves the lights on?","Who is more likely to laugh at the wrong moment?",
"Who has the stranger family?","Who would last longer without a phone?","Who starts DIY jobs and never finishes them?","Who buys the better presents?",
"Who is more likely to sing in the shower?","Who pretends to have read the terms and conditions?","Who is more likely to order dessert “to share” and not share?","Who gets tipsy first?",
"Who is more competitive at board games?","Who is more likely to start a kitchen disco?","Who takes up more of the bed?","Who remembers the anniversary?",
"Who was more nervous on the first date?","Who would the other couples rather be stuck in a lift with?","Who is more likely to skinny-dip?","Who usually wins the argument?",
"Who is usually right?","Who will have the worse hangover tomorrow?","Who packs far too much for a weekend?","Who keeps “just in case” rubbish in a drawer?"
];

// Round 2. One picks in secret, the other guesses.
const KNOW = [
["The house is on fire. Everyone is out. What do you run back for?",["My phone","The photos","Something sentimental and useless","Nothing, let it burn"]],
["You win a million tonight. What is the first thing you do?",["Resign, loudly","Book a trip","Pay everything off","Tell nobody at all"]],
["Which of these would annoy you most?",["Loud chewing","Being late","Wet towel on the bed","Being told to calm down"]],
["You have a completely free Sunday. What do you do?",["Stay in bed","Go for a proper walk","Long lunch with friends","Finally fix something at home"]],
["Which superpower do you take?",["Flying","Being invisible","Reading minds","Stopping time"]],
["What did you notice first about your other half?",["The smile","The eyes","The bum","The voice"]],
["What would you secretly like less of at home?",["Snoring","Tidying up","Television","Visits from relatives"]],
["Last meal on earth. What is it?",["A huge steak","Seafood","Curry","Cheese, all of it"]],
["What is your worst habit?",["Leaving things everywhere","Interrupting","Being on my phone","I have none"]],
["Karaoke is compulsory. What do you sing?",["ABBA","Queen","A tragic love ballad","I hide in the toilet"]],
["Which one would you hate the most?",["Camping in the rain","A silent retreat","A week with no internet","A cruise"]],
["What is the most romantic thing your other half could do tonight?",["A slow dance","Say something nice in public","Drive home","Do all the washing-up"]],
["You can have one person’s job for a day. Which?",["Film star","Prime Minister","Astronaut","Wine critic"]],
["What do you do when you are lost?",["Ask someone","Trust the phone","Trust my instinct","Blame my other half"]],
["What would you spend too much money on?",["Food and wine","Clothes","Gadgets","Travel"]],
["Which animal are you before breakfast?",["A bear","A sloth","A labrador","A wasp"]],
["Pick your escape.",["Beach","Mountains","A big city","My own sofa"]],
["Your other half has cooked something awful. What do you say?",["“Delicious!”","“Interesting…”","The truth","“Shall we order pizza?”"]],
["What is your real New Year’s resolution?",["Exercise more","Drink less","Work less","I don’t do those"]],
["Which film night do you choose?",["Comedy","Thriller","Romance","Anything with explosions"]],
["What scares you most?",["Spiders","Heights","Public speaking","My mother-in-law"]],
["What would you do with a time machine?",["Visit my younger self","See the future","Meet someone famous","Bet on some football"]],
["Which compliment do you like best?",["“You’re so funny”","“You’re so clever”","“You look gorgeous”","“You were right”"]],
["Someone brings out a guitar at a party. What do you do?",["Sing along","Ask for a song","Head for the kitchen","Take the guitar"]],
["What is the best thing about being in a couple?",["The laughs","The cuddles","Somebody to blame","Two desserts to try"]],
["Which would you give up for a year?",["Alcohol","Chocolate","Social media","Coffee"]],
["It is midnight at a great party. Where are you?",["On the dance floor","Deep in conversation","By the food","Looking for my coat"]],
["Pick a dream home.",["Cottage in the country","City penthouse","House by the sea","A castle, obviously"]]
];

// Round 3. [original, literal translation or phrase, right meaning, wrong, wrong]
const SPAIN = [
["Dar calabazas","To give someone pumpkins","To turn someone down","To cook for someone","To give a terrible present"],
["Estar en la edad del pavo","To be at the age of the turkey","To be an awkward teenager","To be nearly retired","To be ready for Christmas"],
["Ser pan comido","To be eaten bread","To be very easy","To be old news","To be completely broke"],
["No tener pelos en la lengua","To have no hairs on your tongue","To say exactly what you think","To be a fussy eater","To speak several languages"],
["Tomar el pelo a alguien","To take someone’s hair","To pull someone’s leg","To steal their partner","To overcharge them"],
["Buscarle tres pies al gato","To look for three feet on the cat","To make things more complicated than they are","To be extremely unlucky","To look for a cheap deal"],
["Estar como una cabra","To be like a goat","To be a bit mad","To be always hungry","To be good at climbing"],
["Quedarse de piedra","To be left as stone","To be stunned","To be stood up on a date","To fall fast asleep"],
["Dormir la mona","To sleep the monkey","To sleep off a hangover","To share a very small bed","To take a siesta at work"],
["Tirar la casa por la ventana","To throw the house out of the window","To spare no expense","To have a huge row","To move house in a hurry"],
["Ponerse las botas","To put your boots on","To stuff yourself with food","To get ready for a fight","To leave without paying"],
["Pagar el pato","To pay for the duck","To take the blame for someone else","To buy the most expensive dish","To settle an old debt"],
["Mandar a alguien a freír espárragos","To send someone off to fry asparagus","To tell them to get lost","To give them a boring job","To put them on a diet"],
["Cuando las ranas críen pelo","When frogs grow hair","Never","In the spring","Sooner than you think"],
["Tener mala uva","To have bad grape","To be bad-tempered","To have a hangover","To have terrible taste in wine"],
["Dar la vuelta a la tortilla","To flip the omelette","To turn the situation around","To change the subject","To make a mess of dinner"],
["Hablar por los codos","To talk through your elbows","To never stop talking","To lie constantly","To use your hands when you speak"],
["Dar gato por liebre","To give cat instead of hare","To con someone","To make do with leftovers","To give a pet as a present"],
["Arrimar el ascua a su sardina","To pull the embers towards your own sardine","To look after your own interests","To flirt at a barbecue","To arrive just in time for dinner"],
["Irse por los cerros de Úbeda","To wander off over the hills of Úbeda","To go completely off the subject","To elope","To take the scenic route on purpose"],
["Tener la sartén por el mango","To hold the frying pan by the handle","To be in control","To be a great cook","To be about to lose your temper"],
["Echar una cana al aire","To throw a grey hair in the air","To let your hair down for a night","To lie about your age","To worry too much"],
["Se me ha ido el santo al cielo","My saint has gone up to heaven","I completely lost track","I have been forgiven","I am madly in love"],
["Vísteme despacio, que tengo prisa","Dress me slowly, I’m in a hurry","More haste, less speed","I don’t want to go out","Looks matter more than time"],
["Estar hecho polvo","To be turned into dust","To be exhausted","To be very old","To be flat broke"]
];
const BRITAIN = [
["Bob’s your uncle","Bob’s your uncle","And there you have it","You have rich relatives","You can’t choose your family"],
["It’s brass monkeys","It’s brass monkeys","It’s freezing cold","It’s total chaos","It’s a cheap imitation"],
["All mouth and no trousers","All mouth and no trousers","All talk and no action","Badly dressed for the occasion","Always hungry"],
["A face like a wet weekend","A face like a wet weekend","Looking miserable","Looking hungover","Looking very pale"],
["It’s gone pear-shaped","It’s gone pear-shaped","It has gone wrong","It has gone on a diet","It has got bigger than planned"],
["To spend a penny","To spend a penny","To go to the loo","To be very mean with money","To make a wish"],
["To throw a wobbly","To throw a wobbly","To have a tantrum","To dance badly","To serve a jelly"],
["Not enough room to swing a cat","Not enough room to swing a cat","It’s very cramped","Pets are not allowed","There is nothing to do"],
["It fell off the back of a lorry","It fell off the back of a lorry","It’s probably stolen","It’s badly damaged","It arrived late"],
["To pop your clogs","To pop your clogs","To die","To go out dancing","To take your shoes off indoors"],
["To know your onions","To know your onions","To know your subject well","To cry easily","To have grown up on a farm"],
["Mutton dressed as lamb","Mutton dressed as lamb","Someone dressed too young for their age","A cheap roast dinner","A villain who looks innocent"],
["To be cream crackered","To be cream crackered","To be exhausted","To be very posh","To be sunburnt"],
["Donkey’s years","Donkey’s years","A very long time","Your time at school","The bad old days"],
["Budge up","Budge up","Move over and make room","Drink faster","Speak louder"],
["To be full of beans","To be full of beans","To be full of energy","To be lying","To have eaten too much"]
];
