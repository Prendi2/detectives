// 7° Detectives de la Verdad — contenido de los talleres.
// Para cambiar un caso, edita solo los textos de este archivo (no hay nombres de alumnos aquí).
//
// Tipos de pregunta:
//  op: elegir una opción        { k:'op', q, ctx:[líneas], opts:[...], a:índice, fijo:true (no mezclar), pista, porque }
//  cl: clasificar frases        { k:'cl', q, opts:[...], fr:[[frase, índiceDeLaOpciónCorrecta],...], pista, porque }
//  bu: marcar frases            { k:'bu', q, frases:[...], a:[índices que hay que marcar], pista, porque }
//  err (opcional, en 'op'): { índice: "qué pensar si eligió esa opción" }; aparece junto a la pista.
// OJO: no agregues ni quites preguntas en este archivo durante el año: los códigos DV7 ya entregados dejarían de servir.
//      Los textos sí se pueden cambiar. Para más ejercicios sin puntaje usa practica.js.
// Cada pregunta vale 3 puntos: 3 si acierta a la primera, 2 con la pista, 1 si hay que mostrarle la respuesta.

const PRINCIPIOS = ["Identidad", "No contradicción", "Tercero excluido"];

const TALLERES = [
  { n: 1, nombre: "Taller de la Unidad 1", tema: "Verdad, opinión y creencia", fecha: "12 de abril", piezas: ["s1a", "s1b", "c1"] },
  { n: 2, nombre: "Taller de la Unidad 2", tema: "Los tres principios lógicos", fecha: "31 de mayo", piezas: ["s2a", "s2b", "c2", "c3"] },
  { n: 3, nombre: "Repaso de la Unidad 2", tema: "Silogismos y falacias", fecha: "opcional", piezas: ["s3a", "s3b", "c4", "s4a", "s4b", "c5"] }
];

const BASE = [
  // ───────────────────────── TALLER 1 ─────────────────────────
  { id: "s1", tipo: "est", icono: "🔎", titulo: "Verdad, opinión y creencia", unidad: "Unidad 1",
    recuerda: [["Verdad", "dice lo que realmente es; se puede comprobar."], ["Opinión", "es un gusto o un juicio personal; puede tener mejores o peores razones."], ["Creencia", "alguien confía en que es así, pero no lo ha comprobado."], ["Percepción", "es lo que alguien ve o entiende, y puede ser distinto de la realidad."]],
    items: [
      { k: "cl", q: "El 7° azul ganó en el recreo y todos hablan a la vez. ¿Qué es cada frase? (Hay un video donde se ven los goles.)", opts: ["Verdad", "Opinión", "Creencia"],
        fr: [["“El 7° azul ganó 3 a 2.”", 0], ["“Fue el partido más entretenido del año.”", 1], ["“Mañana vamos a ganar otra vez.”", 2]],
        pista: "Pregúntate en cada frase: ¿se puede comprobar?, ¿es un gusto?, ¿o es algo en lo que alguien confía?",
        porque: "El resultado se comprueba con el video. “Entretenido” es un juicio personal. Lo de mañana todavía no pasa: solo se puede creer." },
      { k: "cl", q: "Julieta no encuentra su mochila. Revisó toda la sala con dos amigas. ¿Qué es cada frase?", opts: ["Verdad", "Opinión", "Creencia"],
        fr: [["“La mochila no está en la sala.”", 0], ["“Seguro que alguien se la llevó.”", 2], ["“Esa mochila era la más linda del curso.”", 1]],
        pista: "Decir “seguro” no es lo mismo que haberlo comprobado. Recuerda que revisaron toda la sala.",
        porque: "Revisaron toda la sala: eso está comprobado. Que alguien se la llevó, nadie lo sabe todavía. “La más linda” es un gusto." },
      { k: "op", q: "¿Por qué la frase “El 7° azul ganó 3 a 2” es verdadera?", opts: ["Porque dice lo que realmente pasó.", "Porque la dijeron muchos compañeros.", "Porque el curso está contento con el resultado."], a: 0,
        err: { 1: "Si muchos repitieran “ganó 5 a 0”, ¿pasaría a ser cierto?", 2: "La alegría es lo que sienten; el marcador es otra cosa." },
        pista: "Si nadie la hubiera dicho, ¿el resultado del partido cambiaría?", porque: "Una frase es verdadera cuando dice lo que las cosas son, no cuando la repite mucha gente." },
      { k: "op", q: "Se quebró la ventana de la biblioteca. Simón dice: “Fue la pelota de Bruno, yo lo vi”. Camila dice: “Yo escuché una rama”. Los dos hablan en serio. ¿Qué pasó con la verdad?", opts: ["Hay dos verdades: una de Simón y otra de Camila.", "No hay verdad, porque no se ponen de acuerdo.", "Pasó una sola cosa, aunque cada uno percibió solo una parte."], a: 2,
        err: { 0: "Si hubiera dos verdades, la ventana se habría quebrado dos veces.", 1: "Que no se pongan de acuerdo muestra que falta investigar, no que nada haya pasado." },
        pista: "¿La ventana se pudo quebrar de dos maneras distintas al mismo tiempo?", porque: "La realidad es una. Las percepciones pueden ser varias, y por eso hay que investigar." },
      { k: "op", q: "El grupo de Vicente se juntó a las tres. Él llegó a las cuatro y dijo: “Para mí era a las cuatro, y esa es mi verdad”. En el chat decía “a las tres” y él respondió “ok”. ¿Tiene razón?", opts: ["Sí, porque cada persona tiene su propia verdad.", "Sí, porque lo dice con sinceridad.", "No: el acuerdo fue a las tres, aunque él creyera otra cosa."], a: 2,
        err: { 0: "Si cada uno tuviera su verdad, sería imposible ponerse de acuerdo en una hora.", 1: "Ser sincero es decir lo que uno cree. ¿Y si lo que cree está equivocado?" },
        pista: "Una persona puede ser sincera y estar equivocada.", porque: "Vicente puede ser sincero, pero lo que él creía no cambia lo que se acordó." },
      { k: "op", q: "Un video dice que “el helado de menta engorda menos” y lo comparten 10.000 personas. ¿Eso lo hace verdadero?", opts: ["Sí, porque tanta gente lo cree.", "No: la cantidad de gente no lo comprueba; hay que buscar evidencia.", "Depende de cuántas personas más lo vean."], a: 1,
        err: { 0: "Durante siglos mucha gente creyó que el Sol giraba alrededor de la Tierra. ¿Eso lo hacía verdadero?", 2: "Con diez personas o con un millón, el helado sigue siendo el mismo." },
        pista: "¿Se puede comprobar con algo más que con la cantidad de personas?", porque: "Que muchos lo crean muestra que se difundió, no que sea verdad." }
    ] },

  { id: "c1", tipo: "caso", icono: "🕵️", titulo: "Caso 1: El rumor del chat", unidad: "Unidad 1",
    historia: "A las nueve de la noche llega un mensaje al chat del curso: “Mañana suspenden la prueba. Me lo dijo un amigo de otro curso”. En cinco minutos tiene 14 reacciones de alegría.",
    libreta: ["El profesor no ha avisado nada.", "El amigo del otro curso no está en el chat.", "La prueba sigue apareciendo en el calendario."],
    items: [
      { k: "cl", q: "¿Qué se sabe y qué falta comprobar?", opts: ["Se sabe", "Falta comprobar"],
        fr: [["El mensaje tiene 14 reacciones.", 0], ["Mañana suspenden la prueba.", 1], ["El amigo del otro curso tiene razón.", 1]],
        pista: "Que 14 personas estén contentas, ¿demuestra que la prueba se suspende?", porque: "Las reacciones se ven en el chat. Lo demás solo lo dice un mensaje, y nadie lo ha confirmado." },
      { k: "op", q: "¿Cuál es la mejor manera de comprobarlo?", opts: ["Mirar si el mensaje sigue sumando reacciones.", "Revisar el calendario y preguntarle al profesor.", "Reenviarlo a otro grupo para ver qué dicen."], a: 1,
        err: { 0: "Las reacciones dicen cuánto gustó el mensaje, no si es cierto.", 2: "Reenviarlo hace crecer el rumor, pero no lo comprueba." },
        pista: "Busca a quien de verdad puede saberlo.", porque: "Hay que ir a la fuente. Muchas reacciones muestran que gustó, no que sea verdad." },
      { k: "op", q: "Si reenvías el mensaje sin comprobarlo, ¿qué haces?", opts: ["Ayudo a que se sepa la verdad.", "Hago circular una creencia como si fuera una verdad.", "No pasa nada, porque nadie lo toma en serio."], a: 1,
        err: { 0: "Todavía no sabes si es verdad: nadie lo ha confirmado.", 2: "Si alguien deja de estudiar por tu mensaje, ¿de verdad no pasó nada?" },
        pista: "¿Alguien comprobó el mensaje antes de que tú lo reenvíes?", porque: "Tratar una creencia como verdad la hace más peligrosa: otros dejarán de estudiar por algo que no está comprobado." }
    ],
    informe: "Explica con tus palabras: ¿por qué es peligroso tratar una creencia como si ya fuera una verdad?" },

  // ───────────────────────── TALLER 2 ─────────────────────────
  { id: "s2", tipo: "est", icono: "🧩", titulo: "Los tres principios lógicos", unidad: "Unidad 2",
    recuerda: [["Identidad", "cada cosa es lo que es, y no otra."], ["No contradicción", "algo no puede ser y no ser al mismo tiempo y en el mismo sentido."], ["Tercero excluido", "algo es o no es: no hay una tercera posibilidad."]],
    items: [
      { k: "op", q: "Renata dice: “Mi celular está apagado desde ayer”. Un minuto después: “Esta mañana saqué una foto con mi celular y la mandé”. ¿Qué principio no se respeta?", opts: PRINCIPIOS, a: 1, fijo: true,
        err: { 0: "No dice que el celular sea otra cosa. Mira si una frase niega la otra.", 2: "Nadie buscó una respuesta intermedia: hizo dos afirmaciones que chocan." },
        pista: "Compara las dos frases: ¿pueden ser verdaderas a la misma hora?", porque: "El celular no pudo estar apagado y no estar apagado a la misma hora." },
      { k: "op", q: "Le preguntan al encargado: “¿Regaste la planta ayer?”. Responde: “No es verdad que la regué, y tampoco es verdad que no la regué”. ¿Qué principio no se respeta?", opts: PRINCIPIOS, a: 2, fijo: true,
        err: { 1: "Estás cerca, pero no afirma las dos cosas: las niega las dos." },
        pista: "¿Está buscando una tercera respuesta entre “sí” y “no”?", porque: "O la regó o no la regó. No hay una tercera posibilidad." },
      { k: "op", q: "Tomás llegó segundo en la carrera y dice: “Hoy el segundo lugar es el primer lugar, así que el premio es mío”. ¿Qué principio no se respeta?", opts: PRINCIPIOS, a: 0, fijo: true,
        err: { 1: "Suena a contradicción, pero fíjate en el truco: le cambia el nombre a una cosa para que sea otra." },
        pista: "¿Está tratando una cosa como si fuera otra?", porque: "El segundo lugar es el segundo lugar. Cada cosa es lo que es." },
      { k: "op", q: "En el cine hay un cartel: “No se permite entrar con comida. Puede entrar con la comida que traiga de su casa”. ¿Qué principio no se respeta?", opts: PRINCIPIOS, a: 1, fijo: true,
        err: { 2: "No busca un punto medio: una frase prohíbe y la otra permite lo mismo." },
        pista: "Una frase permite algo. ¿Qué dice la otra sobre lo mismo?", porque: "Permite y no permite entrar con comida, en el mismo lugar y al mismo tiempo." },
      { k: "op", q: "Matilde dice: “El año pasado no me gustaba el ajedrez. Ahora sí me gusta”. Su hermano grita: “¡Te contradices!”. ¿Qué principio no se respeta?", opts: [...PRINCIPIOS, "Ninguno: no hay error"], a: 3, fijo: true,
        err: { 1: "¿Dice que le gusta y no le gusta en el mismo momento?" },
        pista: "Cuidado: una contradicción ocurre al mismo tiempo. ¿Es así aquí?", porque: "Habla de dos momentos distintos. Cambiar de gusto no es contradecirse." },
      { k: "bu", q: "Marca las dos frases que NO pueden ser verdaderas a la vez.", frases: ["Mi hermana vive en Santiago.", "Mi hermana no vive en Santiago.", "Mi hermana tiene 12 años.", "A mi hermana le gusta el cine."], a: [0, 1],
        pista: "Busca dos frases que afirmen y nieguen lo mismo.", porque: "Una afirma y la otra niega lo mismo: no pueden ser verdaderas juntas (no contradicción)." }
    ] },

  { id: "c2", tipo: "caso", icono: "🕵️", titulo: "Caso 2: La pizarra desaparecida", unidad: "Unidad 2",
    historia: "Desapareció la pizarra digital de la sala. Hay tres sospechosos. La regla del caso es: solo el culpable miente; los otros dos dicen la verdad.",
    libreta: ["Ana: “Yo no fui.”", "Beto: “Fue Carla.”", "Carla: “Beto miente.”", "La cámara de la biblioteca muestra que Beto estuvo ahí toda la tarde."],
    items: [
      { k: "bu", q: "Marca las dos declaraciones que se contradicen.", frases: ["Ana: “Yo no fui.”", "Beto: “Fue Carla.”", "Carla: “Beto miente.”"], a: [1, 2],
        pista: "Si de verdad fue Carla, ¿qué pasa con lo que dice Carla de Beto?", porque: "Si fue Carla, Beto dice la verdad y Carla miente. Si no fue Carla, es al revés. No pueden estar los dos en lo cierto." },
      { k: "op", q: "Esas dos declaraciones no pueden ser verdaderas a la vez. ¿Qué principio lo explica?", opts: PRINCIPIOS, a: 1, fijo: true,
        err: { 2: "Casi: ese principio dice que una de las dos tiene que ser verdadera. Aquí se pregunta por qué no pueden serlo las dos." },
        pista: "Algo no puede ser y no ser al mismo tiempo.", porque: "Es la no contradicción: no pueden ser las dos verdaderas." },
      { k: "op", q: "Tampoco pueden ser las dos falsas: una de las dos tiene que ser verdadera. ¿Qué principio lo explica?", opts: PRINCIPIOS, a: 2, fijo: true,
        err: { 1: "Casi: ese principio impide que las dos sean verdaderas. Aquí se pregunta por qué no pueden ser las dos falsas." },
        pista: "O es verdad o no es verdad: no hay una tercera posibilidad.", porque: "Es el tercero excluido: entre “fue Carla” y “no fue Carla” no hay un término medio." },
      { k: "op", q: "Solo miente una persona, y está entre Beto y Carla. ¿Qué puedes concluir de Ana?", opts: ["Dice la verdad, porque el que miente es Beto o Carla.", "Miente, porque nadie le cree.", "No se puede saber nada."], a: 0,
        err: { 1: "Que le crean o no, no cambia si dice la verdad.", 2: "Vuelve a la regla del caso: hay un solo mentiroso." },
        pista: "Si solo hay un mentiroso y ya está entre Beto y Carla, ¿queda lugar para Ana?", porque: "Hay un solo mentiroso y ya está entre Beto y Carla: Ana dice la verdad." },
      { k: "op", q: "El culpable es quien miente. La cámara muestra que Beto estuvo en la biblioteca. ¿Quién fue?", opts: ["Ana", "Beto", "Carla"], a: 2, fijo: true,
        err: { 0: "Ya sabes que Ana dice la verdad, y el culpable miente.", 1: "Revisa la libreta: ¿dónde estuvo Beto toda la tarde?" },
        pista: "El culpable es Beto o Carla. ¿Cuál de los dos puede haber estado en la sala?", porque: "El culpable es Beto o Carla. Beto estuvo en la biblioteca, así que fue Carla; por eso su frase “Beto miente” es la falsa." },
      { k: "bu", q: "Para acusar a Carla necesitas pruebas lógicas. Marca las dos que sirven.", frases: ["Beto y Carla se contradicen, así que uno de los dos miente.", "La cámara muestra que Beto estuvo en la biblioteca.", "Ana se veía nerviosa.", "Carla es la más alta del curso."], a: [0, 1],
        pista: "Una es una consecuencia de la lógica y la otra es un hecho comprobable.", porque: "La contradicción dice que uno miente; la cámara descarta a Beto. Estar nervioso o ser alto no prueba nada." }
    ],
    informe: "Cuenta en dos oraciones cómo descubriste al culpable usando los principios lógicos." },

  { id: "c3", tipo: "caso", icono: "🕵️", titulo: "Caso 3: La caja", unidad: "Unidad 2",
    historia: "Desapareció el premio que estaba en una caja. El sospechoso está nervioso y dice tres frases seguidas en el mismo minuto.",
    libreta: ["Hay una sola caja.", "Las tres frases las dijo en el mismo minuto.", "En cada frase se rompe un principio distinto."],
    items: [
      { k: "cl", q: "¿Qué principio rompe cada frase?", opts: PRINCIPIOS,
        fr: [["“La caja tenía llave y, en ese mismo momento, no tenía llave.”", 1], ["“No es verdad que la abrí y tampoco es verdad que no la abrí.”", 2], ["“Esta caja no es esta caja.”", 0]],
        pista: "Una frase afirma y niega a la vez. Otra niega las dos posibilidades. Otra dice que algo no es lo que es.",
        porque: "Tener y no tener llave: no contradicción. Ni la abrió ni no la abrió: tercero excluido. La caja no es la caja: identidad." },
      { k: "op", q: "¿Qué puedes concluir con seguridad?", opts: ["Que el sospechoso se llevó el premio.", "Que no todo lo que dijo puede ser verdad.", "Que nunca hubo un premio."], a: 1,
        err: { 0: "Enredarse, o incluso mentir, no prueba que se haya llevado el premio.", 2: "Relee la historia: el premio estaba en la caja." },
        pista: "Contradecirse demuestra que algo es falso. ¿Demuestra también quién fue?", porque: "Sus frases no pueden ser todas verdaderas, pero para saber quién fue se necesitan pruebas." }
    ],
    informe: "¿Para qué te sirven los tres principios cuando escuchas una discusión?" },

  // ───────────────────────── TALLER 3 ─────────────────────────
  { id: "s3", tipo: "est", icono: "⚖️", titulo: "Silogismos: premisas y conclusión", unidad: "Unidad 2", lab: "silogismo",
    recuerda: [["Silogismo", "argumento con dos premisas y una conclusión que se sigue de ellas."], ["Válido", "si las premisas fueran verdaderas, la conclusión tendría que serlo."], ["Verdadero", "dice lo que realmente es. Una frase es verdadera; un argumento es válido o inválido."], ["Ojo", "un argumento puede ser válido y tener una conclusión falsa, si alguna premisa es falsa."]],
    items: [
      { k: "ar", q: "Ordena este argumento: toca primero la premisa mayor, después la premisa menor y al final la conclusión.",
        orden: ["Todos los mamíferos tienen pelo.", "Todos los gatos son mamíferos.", "Todos los gatos tienen pelo."],
        pista: "La conclusión es lo que se quiere demostrar y va al final. La premisa mayor es la regla general.", porque: "Mayor: todos los mamíferos tienen pelo. Menor: los gatos son mamíferos. Conclusión: los gatos tienen pelo." },
      { k: "op", q: "¿Es válido este silogismo?", ctx: ["Todos los perros son animales.", "Rocky es un perro.", "Por lo tanto, Rocky es un animal."], opts: ["Válido", "Inválido"], a: 0, fijo: true,
        pista: "Si las dos premisas son verdaderas, ¿puede ser falsa la conclusión?", porque: "Rocky está dentro de los perros, y los perros dentro de los animales: la conclusión se sigue." },
      { k: "op", q: "¿Es válido este silogismo?", ctx: ["Todos los gatos son mamíferos.", "Mi vecino es mamífero.", "Por lo tanto, mi vecino es un gato."], opts: ["Válido", "Inválido"], a: 1, fijo: true,
        pista: "¿Los gatos son los únicos mamíferos? ¿Quién más podría ser el vecino?", porque: "Los perros y las ballenas también son mamíferos. Ser mamífero no prueba que sea un gato." },
      { k: "op", q: "Todos los peces vuelan. Un salmón es un pez. Por lo tanto, el salmón vuela. ¿Qué es correcto?", opts: ["Es válido, pero su conclusión es falsa porque una premisa es falsa.", "Es inválido porque el salmón no vuela.", "Es válido y verdadero."], a: 0,
        err: { 1: "Miras si la conclusión es verdadera. Pero “válido” pregunta otra cosa: si se sigue de las premisas.", 2: "¿Has visto alguna vez un salmón volando?" },
        pista: "Separa dos preguntas: ¿la conclusión sale de las premisas? ¿Las premisas son verdaderas?", porque: "La forma es válida, pero la primera premisa es falsa. Validez y verdad son cosas distintas." },
      { k: "op", q: "Completa el silogismo: “Todos los delfines son mamíferos. ______. Por lo tanto, Flipper es mamífero.”", opts: ["Flipper es un delfín.", "Flipper vive en el mar.", "Los mamíferos respiran aire."], a: 0,
        err: { 1: "Un tiburón también vive en el mar, y no es mamífero.", 2: "Habla de los mamíferos, pero no dice nada de Flipper." },
        pista: "Falta la frase que conecta a Flipper con los delfines.", porque: "Sin saber que Flipper es un delfín, no se puede concluir que sea mamífero." },
      { k: "op", q: "Ana dice: “Todos los chilenos son futbolistas. Pablo es chileno. Por lo tanto, Pablo es futbolista”. ¿Es una buena razón para creer que Pablo es futbolista?", opts: ["Sí, porque es válido.", "No: es válido, pero la primera premisa es falsa.", "No, porque es inválido."], a: 1,
        err: { 0: "“Válido” solo dice que la conclusión se sigue. ¿Y si una premisa es falsa?", 2: "La conclusión sí se sigue de las premisas. El problema está en otra parte." },
        pista: "¿Es verdad que todos los chilenos son futbolistas?", porque: "Un argumento válido solo convence si además sus premisas son verdaderas." }
    ] },

  { id: "s4", tipo: "est", icono: "🎭", titulo: "Cazador de falacias", unidad: "Unidad 2",
    recuerda: [["Ataque personal", "se ataca a la persona en vez de su argumento."], ["Generalización apresurada", "se concluye “todos” con muy pocos casos."], ["Falso dilema", "se presentan solo dos opciones cuando hay más."], ["Apelación a la mayoría", "se dice que algo es verdad porque muchos lo creen."], ["Hombre de paja", "se deforma lo que dijo el otro para atacarlo más fácil."]],
    items: [
      { k: "bu", q: "Lee el chat del curso. Pasa la lupa: marca el mensaje que tiene el truco.", frases: ["Sofi: Propongo que el recreo largo sea los viernes.", "Nico: Buena idea, ya lo hablamos en clases.", "Vale: No le hagan caso a Sofi, siempre llega tarde.", "Mati: Mejor veamos cuántos están de acuerdo."], a: [2],
        pista: "Busca el mensaje que no responde a la propuesta.", porque: "Vale no discute el recreo largo: ataca a Sofi (ataque personal)." },
      { k: "bu", q: "Otro chat. Marca el mensaje con el truco.", frases: ["Leo: Creo que hay que cuidar más las plantas del patio.", "Dani: Entonces según tú nos pasamos el día regando y no jugamos nunca.", "Fran: Podríamos turnarnos una vez por semana.", "Leo: Sí, así no se pierde tiempo de juego."], a: [1],
        pista: "¿Leo dijo eso, o Dani exageró lo que dijo?", porque: "Dani deforma lo que dijo Leo (hombre de paja)." },
      { k: "op", q: "—Propongo reciclar más en el colegio. —No le hagan caso a Tomás: ni siquiera ordena su mochila. ¿Qué falacia es?", opts: ["Ataque personal", "Generalización apresurada", "Falso dilema", "Apelación a la mayoría"], a: 0,
        pista: "¿Responde a la propuesta o ataca a quien la hace?", porque: "No dice nada contra reciclar: ataca a Tomás." },
      { k: "op", q: "“Conocí a dos chicos de otro colegio y fueron groseros. Todos los de ese colegio son groseros.” ¿Qué falacia es?", opts: ["Ataque personal", "Generalización apresurada", "Falso dilema", "Hombre de paja"], a: 1,
        err: { 0: "Habla mal de otros, sí, pero fíjate en el salto: de dos casos a todos." },
        pista: "¿Cuántos casos mira y cuántos concluye?", porque: "De dos casos concluye sobre todos." },
      { k: "op", q: "“O estudias toda la tarde, o eres un flojo.” ¿Qué falacia es?", opts: ["Apelación a la mayoría", "Generalización apresurada", "Falso dilema", "Ataque personal"], a: 2,
        err: { 3: "Dice algo feo, pero el truco está en el “o… o…”." },
        pista: "¿Hay solo dos posibilidades?", porque: "Se puede estudiar un rato, descansar y no ser flojo: hay más opciones." },
      { k: "op", q: "“Todo el curso usa esa aplicación, así que tiene que ser la mejor.” ¿Qué falacia es?", opts: ["Falso dilema", "Apelación a la mayoría", "Hombre de paja", "Ataque personal"], a: 1,
        pista: "¿La razón es la calidad de la aplicación o cuánta gente la usa?", porque: "Que muchos la usen no prueba que sea la mejor." },
      { k: "op", q: "—Creo que deberíamos tener menos tarea. —¿Ah sí? Entonces quieres que nunca estudiemos. ¿Qué falacia es?", opts: ["Hombre de paja", "Generalización apresurada", "Falso dilema", "Apelación a la mayoría"], a: 0,
        err: { 2: "No da dos opciones: cambia lo que dijo el otro." },
        pista: "¿Eso fue lo que dijo la primera persona?", porque: "Deforma “menos tarea” y lo convierte en “nunca estudiar”, que es más fácil de rechazar." },
      { k: "op", q: "¿Cuál de estas es una buena razón y NO una falacia?", opts: ["“Los dos hermanos de Ana sacaron buenas notas; por eso ella también sacará.”", "“Sé que el agua hierve a 100 °C al nivel del mar porque se ha medido muchas veces.”", "“No le creas a Pedro, siempre anda despeinado.”"], a: 1,
        err: { 0: "Dos hermanos no alcanzan para saber cómo le irá a Ana.", 2: "El aspecto de Pedro no dice nada sobre si tiene razón." },
        pista: "Busca la que se apoya en evidencia comprobable.", porque: "Se apoya en una medición repetida y comprobable. Las otras generalizan o atacan a la persona." }
    ] },

  { id: "c4", tipo: "caso", icono: "🕵️", titulo: "Caso 4: La capucha y la tarea", unidad: "Unidad 2",
    historia: "En el recreo, Valentina acusa a Matías de no haber hecho la tarea. Para convencer a todos arma un argumento.",
    libreta: ["Argumento de Valentina: “Todos los que usan capucha olvidan su tarea. Matías usa capucha. Por lo tanto, Matías olvidó su tarea.”"],
    items: [
      { k: "op", q: "¿Es válido el argumento de Valentina?", opts: ["Válido", "Inválido"], a: 0, fijo: true,
        pista: "Si las dos premisas fueran verdaderas, ¿la conclusión se seguiría?", porque: "La forma es válida: si todos los de capucha olvidan la tarea y Matías usa capucha, entonces la olvidó." },
      { k: "op", q: "¿Es un buen argumento para acusar a Matías?", opts: ["Sí, porque es válido.", "No: la primera premisa es falsa (generalización apresurada).", "No: es inválido."], a: 1,
        err: { 0: "“Válido” solo dice que la conclusión se sigue. ¿Son verdaderas las premisas?", 2: "Ya viste que la conclusión se sigue. El problema está en otra parte." },
        pista: "¿Es verdad que todos los que usan capucha olvidan su tarea?", porque: "Ser válido no basta: una premisa falsa arruina la acusación." },
      { k: "op", q: "Valentina insiste: “Todos los que olvidan la tarea se distraen. Matías se distrae. Por lo tanto, Matías olvidó la tarea”. ¿Es válido?", opts: ["Válido", "Inválido"], a: 1, fijo: true,
        pista: "¿Solo los que olvidan la tarea se distraen? Piensa en el ejemplo de los gatos y los mamíferos.", porque: "Otras personas se distraen sin olvidar la tarea. Es el mismo error que “mi vecino es mamífero, entonces es un gato”." },
      { k: "op", q: "Matías responde: “A Valentina no hay que creerle, sacó un 4 en la prueba”. ¿Qué falacia es?", opts: ["Ataque personal", "Falso dilema", "Apelación a la mayoría", "Hombre de paja"], a: 0,
        pista: "¿Responde al argumento o ataca a quien lo dice?", porque: "Las notas de Valentina no dicen si el argumento es bueno o malo." }
    ],
    informe: "Explica con tus palabras la diferencia entre que un argumento sea válido y que sea verdadero." }
];


// ───────────────────────── ESTRUCTURA DE NIVELES ─────────────────────────
// Las estaciones largas se parten en dos niveles (Pistas e Interrogatorio) para que la dificultad suba de a poco.
const _b = id => BASE.find(p => p.id === id);
const _parte = (id, nuevo, d, h, titulo) => ({ ..._b(id), id: nuevo, titulo, items: _b(id).items.slice(d, h), recuerda: d === 0 ? _b(id).recuerda : undefined });
const PIEZAS = [
  _parte("s1", "s1a", 0, 3, "Pistas: ¿verdad, opinión o creencia?"),
  _parte("s1", "s1b", 3, 6, "Interrogatorio: testigos y rumores"),
  _b("c1"),
  _parte("s2", "s2a", 0, 3, "Pistas: los tres principios"),
  _parte("s2", "s2b", 3, 6, "Interrogatorio: ¿hay contradicción?"),
  _b("c2"), _b("c3"),
  _parte("s3", "s3a", 0, 3, "Pistas: premisas y conclusión"),
  _parte("s3", "s3b", 3, 6, "Interrogatorio: ¿válido o verdadero?"),
  { ..._b("c4"), items: _b("c4").items.slice(0, 3) },
  _parte("s4", "s4a", 0, 3, "Pistas: el chat del curso"),
  _parte("s4", "s4b", 3, 6, "Interrogatorio: ¿qué truco es?"),
  { id: "c5", tipo: "caso", icono: "🎪", titulo: "Caso 5: La discusión sigue", unidad: "Unidad 2",
    historia: "Terminó el recreo, pero la discusión sigue en la sala. Todos hablan a la vez, y cada frase puede esconder un truco.",
    libreta: ["Valentina acusó a Matías de olvidar su tarea solo porque usa capucha.", "En cada frase, pregúntate: ¿responde a la idea o la esquiva?"],
    items: [..._b("s4").items.slice(6), _b("c4").items[3]] }
];
/* Orden de las preguntas dentro del código DV7: [pieza, pregunta]. Es el orden con que se crearon los primeros códigos.
   No lo cambies: así los códigos ya entregados siguen sirviendo aunque los niveles se reorganicen. */
const ORDEN_CODIGO = [["s1a", 0, 3], ["s1b", 0, 3], ["c1", 0, 3], ["s2a", 0, 3], ["s2b", 0, 3], ["c2"], ["c3"], ["s3a", 0, 3], ["s3b", 0, 3], ["s4a", 0, 3], ["s4b", 0, 3], ["c5", 0, 2], ["c4", 0, 3], ["c5", 2, 3]]
  .flatMap(([id, d = 0, h]) => { const n = h || PIEZAS.find(p => p.id === id).items.length; return Array.from({ length: n - d }, (_, i) => [id, d + i]); });
const BARRIOS = [
  { id: "b1", nombre: "Barrio Verdad", icono: "🔎", color: "#1f7a74", unidad: "Unidad 1", tema: "Verdad, opinión y creencia", taller: "Taller U1 · 12 de abril",
    niveles: [{ id: "b1n1", titulo: "Nivel 1 · Pistas", desc: "Reconoce qué es verdad, opinión y creencia.", piezas: ["s1a"] },
              { id: "b1n2", titulo: "Nivel 2 · Interrogatorio", desc: "Testigos, percepciones y verdades “propias”.", piezas: ["s1b"] },
              { id: "b1n3", titulo: "Nivel 3 · Caso cerrado", desc: "Resuelve el caso del rumor del chat.", piezas: ["c1"] }] },
  { id: "b2", nombre: "Barrio Principios", icono: "🧩", color: "#b3261e", unidad: "Unidad 2", tema: "Identidad, no contradicción y tercero excluido", taller: "Taller U2 · 31 de mayo",
    niveles: [{ id: "b2n1", titulo: "Nivel 1 · Pistas", desc: "Descubre qué principio se rompe.", piezas: ["s2a"] },
              { id: "b2n2", titulo: "Nivel 2 · Interrogatorio", desc: "Distingue cuándo hay contradicción y cuándo no.", piezas: ["s2b"] },
              { id: "b2n3", titulo: "Nivel 3 · Casos cerrados", desc: "Dos casos: la pizarra y la caja.", piezas: ["c2", "c3"] }] },
  { id: "b3", nombre: "Barrio Silogismos", icono: "⚖️", color: "#5a4bb0", unidad: "Unidad 2", tema: "Premisas, conclusión, validez y verdad", taller: "Tarea U2 · clase 5",
    niveles: [{ id: "b3n1", titulo: "Nivel 1 · Pistas", desc: "Ordena argumentos y descubre si la conclusión se sigue.", piezas: ["s3a"] },
              { id: "b3n2", titulo: "Nivel 2 · Interrogatorio", desc: "Distingue entre ser válido y ser verdadero.", piezas: ["s3b"] },
              { id: "b3n3", titulo: "Nivel 3 · Caso cerrado", desc: "Resuelve el caso de la capucha y la tarea.", piezas: ["c4"] }] },
  { id: "b4", nombre: "Barrio Falacias", icono: "🎭", color: "#c2378a", unidad: "Unidad 2", tema: "Trucos que parecen buenas razones", taller: "Repaso (opcional)",
    niveles: [{ id: "b4n1", titulo: "Nivel 1 · Pistas", desc: "Encuentra el mensaje con truco en el chat.", piezas: ["s4a"] },
              { id: "b4n2", titulo: "Nivel 2 · Interrogatorio", desc: "Ponle nombre a cada falacia.", piezas: ["s4b"] },
              { id: "b4n3", titulo: "Nivel 3 · Caso cerrado", desc: "La discusión sigue: separa razones de trucos.", piezas: ["c5"] }] }
];
const RANGOS = [{ n: "Aprendiz de detective", min: 0 }, { n: "Detective", min: 0.15 }, { n: "Inspector", min: 0.45 }, { n: "Detective Jefe", min: 0.8 }];
