// The Spanish questions. Same order as questions.js: number 5 here is number 5 there, so the language can change halfway through a game.

// Round 1. Back to back: hand up if the answer is you.
const WHO_ES = [
"¿Quién ronca más fuerte?","¿Quién se perdería hasta con el GPS puesto?","¿Quién dijo primero «te quiero»?","¿Quién tarda más en arreglarse?",
"¿Quién pide perdón antes después de una bronca?","¿Quién se queda con todo el edredón?","¿Quién conduce peor?","¿Quién es peor copiloto?",
"¿Quién aguantaría más en una isla desierta?","¿Quién gasta más y lo llama «inversión»?","¿Quién se duerme antes viendo una película?","¿Quién llora antes con un anuncio?",
"¿Quién dio el primer paso?","¿Quién se pone peor con un simple resfriado?","¿Quién coloca bien el lavavajillas?","¿Quién dice «cinco minutos» y son cuarenta?",
"¿Quién se comería el último polvorón y lo negaría?","¿Quién besa mejor?","¿Quién da más vergüenza bailando?","¿Quién tiene más ropa sin estrenar?",
"¿Quién habla más durante una película?","¿Quién tiene más papeletas de dormirse antes de medianoche?","¿Quién se hace amigo de cualquiera en una cola?","¿Quién tiene peor humor antes del primer café?",
"¿Quién manda más mensajes a quien no era?","¿Quién coquetea para que le inviten a una copa?","¿Quién llevaba peor pelo cuando os conocisteis?","¿Quién siempre tiene frío, o calor, y lo dice?",
"¿Quién es dueño y señor del mando de la tele?","¿Quién ganaría un pulso?","¿Quién se deja las luces encendidas?","¿A quién le da la risa cuando menos toca?",
"¿Quién tiene la familia más rara?","¿Quién aguantaría más sin móvil?","¿Quién empieza chapuzas en casa y no las termina?","¿Quién hace mejores regalos?",
"¿Quién canta más en la ducha?","¿Quién finge que se ha leído las condiciones de uso?","¿Quién pide un postre «para compartir» y no comparte?","¿A quién se le sube antes el vino?",
"¿Quién tiene peor perder en los juegos de mesa?","¿Quién monta antes una discoteca en la cocina?","¿Quién ocupa más cama?","¿Quién se acuerda del aniversario?",
"¿Quién estaba más de los nervios en la primera cita?","¿Con quién preferirían las otras parejas quedarse atrapadas en un ascensor?","¿Quién se bañaría en el mar sin ropa?","¿Quién suele ganar las discusiones?",
"¿Quién suele tener razón?","¿Quién tendrá peor resaca mañana?","¿Quién se lleva media casa para un fin de semana?","¿Quién guarda trastos en un cajón «por si acaso»?"
];

// Round 2. One picks in secret, the other guesses.
const KNOW_ES = [
["Se quema la casa. Todo el mundo está fuera. ¿Por qué vuelves a entrar?",["Por el móvil","Por las fotos","Por un trasto con valor sentimental","Por nada, que arda"]],
["Esta noche te toca un millón. ¿Qué es lo primero que haces?",["Dejar el trabajo, a gritos","Reservar un viaje","Pagar todas las deudas","No decírselo a nadie"]],
["¿Qué te saca más de quicio?",["Que mastiquen con ruido","Que lleguen tarde","La toalla mojada en la cama","Que me digan «cálmate»"]],
["Tienes un domingo entero libre. ¿Qué haces?",["Quedarme en la cama","Salir a andar de verdad","Comida larga con amigos","Arreglar por fin algo en casa"]],
["¿Con qué superpoder te quedas?",["Volar","Ser invisible","Leer la mente","Parar el tiempo"]],
["¿En qué te fijaste primero de tu pareja?",["En la sonrisa","En los ojos","En el culo","En la voz"]],
["En secreto, ¿de qué querrías menos en casa?",["Ronquidos","Recoger","Tele","Visitas de la familia"]],
["Tu última cena. ¿Qué pides?",["Un chuletón enorme","Marisco","La tortilla de mi madre","Queso, todo el que haya"]],
["¿Cuál es tu peor costumbre?",["Dejarlo todo por medio","Interrumpir","Estar con el móvil","No tengo ninguna"]],
["El karaoke es obligatorio. ¿Qué cantas?",["ABBA","Raffaella Carrà","Una balada de desamor","Me escondo en el baño"]],
["¿Qué plan te daría más horror?",["Acampar con lluvia","Un retiro de silencio","Una semana sin internet","Un crucero"]],
["¿Qué sería lo más romántico que podría hacer tu pareja esta noche?",["Sacarme a bailar una lenta","Decirme algo bonito delante de todos","Conducir a la vuelta","Fregarlo todo"]],
["Puedes tener el trabajo de otra persona por un día. ¿Cuál?",["Estrella de cine","Presidir el Gobierno","Astronauta","Crítica de vinos"]],
["¿Qué haces cuando te pierdes?",["Preguntar","Fiarme del móvil","Fiarme de mi instinto","Echarle la culpa a mi pareja"]],
["¿En qué te gastarías más de la cuenta?",["Comida y vino","Ropa","Cacharros y tecnología","Viajes"]],
["¿Qué animal eres antes del desayuno?",["Un oso","Un perezoso","Un labrador","Una avispa"]],
["Elige tu escapada.",["Playa","Montaña","Una gran ciudad","Mi propio sofá"]],
["Tu pareja ha cocinado algo horrible. ¿Qué dices?",["«¡Riquísimo!»","«Qué… original»","La verdad","«¿Pedimos una pizza?»"]],
["¿Cuál es tu verdadero propósito de Año Nuevo?",["Hacer más ejercicio","Beber menos","Trabajar menos","Yo no hago propósitos"]],
["Noche de cine. ¿Qué eliges?",["Comedia","Suspense","Romántica","Cualquiera con explosiones"]],
["¿Qué te da más miedo?",["Las arañas","Las alturas","Hablar en público","Mi suegra"]],
["¿Qué harías con una máquina del tiempo?",["Visitarme de joven","Ver el futuro","Conocer a alguien famoso","Jugar a la quiniela"]],
["¿Qué piropo te gusta más?",["«Qué gracia tienes»","«Qué inteligencia»","«Estás increíble»","«Tenías razón»"]],
["En una fiesta alguien saca una guitarra. ¿Qué haces?",["Cantar también","Pedir una canción","Irme a la cocina","Quitarle la guitarra"]],
["¿Qué es lo mejor de tener pareja?",["Las risas","Los mimos","Tener a quien echar la culpa","Probar dos postres"]],
["¿A qué renunciarías durante un año?",["Al alcohol","Al chocolate","A las redes sociales","Al café"]],
["Son las doce en una fiesta estupenda. ¿Dónde estás?",["En la pista de baile","En plena conversación profunda","Al lado de la comida","Buscando mi abrigo"]],
["Elige la casa de tus sueños.",["Casa de campo","Ático en la ciudad","Casa junto al mar","Un castillo, por supuesto"]]
];

// Round 3. [original, what is read out, right meaning, wrong, wrong]
// Spanish sayings, for the British couples. They are read out as they are.
const SPAIN_ES = [
["Dar calabazas","Dar calabazas","Rechazar a alguien","Cocinar para alguien","Hacer un regalo horrible"],
["Estar en la edad del pavo","Estar en la edad del pavo","Ser un adolescente insoportable","Estar a punto de jubilarse","Tener ganas de Navidad"],
["Ser pan comido","Ser pan comido","Ser facilísimo","Ser algo que ya sabe todo el mundo","No tener ni un euro"],
["No tener pelos en la lengua","No tener pelos en la lengua","Decir lo que piensas sin rodeos","Ser muy especial para comer","Hablar varios idiomas"],
["Tomar el pelo a alguien","Tomar el pelo a alguien","Burlarse de alguien en broma","Quitarle la pareja","Cobrarle de más"],
["Buscarle tres pies al gato","Buscarle tres pies al gato","Complicar lo que es sencillo","Tener muy mala suerte","Buscar una ganga"],
["Estar como una cabra","Estar como una cabra","Estar un poco loco","Tener siempre hambre","Trepar muy bien"],
["Quedarse de piedra","Quedarse de piedra","Llevarse una sorpresa enorme","Esperar a una cita que no aparece","Dormirse profundamente"],
["Dormir la mona","Dormir la mona","Dormir para que se pase la borrachera","Compartir una cama muy pequeña","Echarse la siesta en el trabajo"],
["Tirar la casa por la ventana","Tirar la casa por la ventana","Gastar sin mirar el precio","Tener una bronca enorme","Mudarse con prisas"],
["Ponerse las botas","Ponerse las botas","Comer muchísimo","Prepararse para una pelea","Irse sin pagar"],
["Pagar el pato","Pagar el pato","Cargar con la culpa de otro","Pedir el plato más caro","Saldar una deuda antigua"],
["Mandar a alguien a freír espárragos","Mandar a alguien a freír espárragos","Decirle que te deje en paz","Darle un trabajo aburrido","Ponerlo a dieta"],
["Cuando las ranas críen pelo","Cuando las ranas críen pelo","Nunca","En primavera","Antes de lo que crees"],
["Tener mala uva","Tener mala uva","Tener mal carácter","Tener resaca","No entender nada de vinos"],
["Dar la vuelta a la tortilla","Dar la vuelta a la tortilla","Cambiar por completo una situación","Cambiar de tema","Estropear la cena"],
["Hablar por los codos","Hablar por los codos","No callarse nunca","Mentir constantemente","Mover mucho las manos al hablar"],
["Dar gato por liebre","Dar gato por liebre","Engañar a alguien","Apañarse con las sobras","Regalar una mascota"],
["Arrimar el ascua a su sardina","Arrimar el ascua a su sardina","Mirar por su propio interés","Ligar en una barbacoa","Llegar justo a la hora de cenar"],
["Irse por los cerros de Úbeda","Irse por los cerros de Úbeda","Salirse por completo del tema","Fugarse para casarse","Ir por el camino más bonito"],
["Tener la sartén por el mango","Tener la sartén por el mango","Ser quien controla la situación","Cocinar de maravilla","Estar a punto de perder los nervios"],
["Echar una cana al aire","Echar una cana al aire","Darse una alegría por una noche","Mentir sobre la edad","Preocuparse demasiado"],
["Se me ha ido el santo al cielo","Se me ha ido el santo al cielo","Me he despistado por completo","Me han perdonado","Me he enamorado locamente"],
["Vísteme despacio, que tengo prisa","Vísteme despacio, que tengo prisa","Con prisas se tarda más","No me apetece salir","La imagen importa más que el tiempo"],
["Estar hecho polvo","Estar hecho polvo","Estar agotado","Ser viejísimo","Estar arruinado"]
];
// British sayings, translated word for word. The original is shown with the answer.
const BRITAIN_ES = [
["Bob’s your uncle","Bob es tu tío","Y ya está, así de fácil","Tienes parientes ricos","La familia no se elige"],
["It’s brass monkeys","Hace monos de latón","Hace un frío que pela","Esto es un caos","Es una imitación barata"],
["All mouth and no trousers","Todo boca y nada de pantalones","Mucho hablar y poco hacer","Ir mal vestido para la ocasión","Tener siempre hambre"],
["A face like a wet weekend","Cara de fin de semana mojado","Cara de pena","Cara de resaca","Estar muy pálido"],
["It’s gone pear-shaped","Se ha puesto con forma de pera","Ha salido fatal","Se ha puesto a dieta","Ha crecido más de la cuenta"],
["To spend a penny","Gastar un penique","Ir al baño","Ser muy tacaño","Pedir un deseo"],
["To throw a wobbly","Lanzar un tembleque","Coger una rabieta","Bailar fatal","Servir una gelatina"],
["Not enough room to swing a cat","No hay sitio ni para balancear un gato","Es un sitio diminuto","No se admiten mascotas","Aquí no hay nada que hacer"],
["It fell off the back of a lorry","Se cayó de la parte de atrás de un camión","Seguramente es robado","Está hecho una pena","Llegó tarde"],
["To pop your clogs","Reventar los zuecos","Morirse","Salir a bailar","Descalzarse al entrar en casa"],
["To know your onions","Conocer tus cebollas","Saber mucho de un tema","Llorar con facilidad","Haberse criado en una granja"],
["Mutton dressed as lamb","Oveja vieja vestida de cordero","Alguien que viste demasiado joven para su edad","Un asado barato","Un malo con cara de bueno"],
["To be cream crackered","Estar hecho una galleta salada","Estar agotado","Ser muy pijo","Haberse quemado al sol"],
["Donkey’s years","Años de burro","Muchísimo tiempo","Los años del colegio","Los malos tiempos"],
["Budge up","Menéate hacia arriba","Hazme sitio","Bebe más rápido","Habla más alto"],
["To be full of beans","Estar lleno de judías","Estar lleno de energía","Estar mintiendo","Haber comido demasiado"]
];
