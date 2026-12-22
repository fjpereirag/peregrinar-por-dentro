// Peregrinar por dentro · datos de cada lugar
// ---------------------------------------------------------------
// PARA AÑADIR UN LUGAR NUEVO: copia el bloque de Getsemaní entero
// (desde la llave { hasta la llave } con coma), pégalo debajo y cambia
// los textos y las coordenadas. El número 1, 2, 3… marca el orden.
//
// publicar: día en que sale el lugar (AAAA-MM-DD). Antes no se ve; para revisarlo, ?l=<id>&previa
// activo:   true = se ve (a partir de su fecha) · false = retirado de la web, aunque haya llegado la fecha
// whatsapp: una sola frase impactante (con el nombre del lugar entre *asteriscos*) que invita a abrir el enlace.
// coord:   latitud y longitud del lugar, para el mapa de situación de la portada
//          (Google Maps u OpenStreetMap → clic derecho sobre el lugar → copiar las dos cifras).
// cita:    referencia bíblica de cada apartado (sale en versalitas bajo el título).
// IMÁGENES: van en img/<id>/ con estos nombres (los mismos que los audios):
//            00 portada · 01, 02… un número por apartado · después, la frase final y la oración
//            (Getsemaní, 5 apartados: 06 frase, 07 oración · Emaús, 6 apartados: 07 frase, 08 oración)
//          00.webp (horizontal, 16:9) y, si quieres, 00-movil.webp (vertical, 9:16).
// imagenes: (opcional) ajuste de cada imagen:
//            foco   qué punto se mantiene a la vista al recortar y hacia dónde se acerca ('50% 50%' = centro)
//            zoom   cuánto se acerca el movimiento lento (1.12 = un 12 %)
// ---------------------------------------------------------------
window.LUGARES = [
  {
    id: 'getsemani',
    numero: 1,
    publicar: '2026-10-28',
    activo: true,
    nombre: 'Getsemaní',
    titulo: 'Cuando rezar no significa dejar de tener miedo',
    entradilla: 'Hay noches en las que la fe apenas consigue pronunciar una frase: «Padre, estoy aquí».',
    ubicacion: 'Monte de los Olivos · Jerusalén',
    coord: [31.77945, 35.23975],
    secciones: [
      {
        id: 'pregunta',
        cita: 'Mc 14,34',
        parrafos: [
          '¿Alguna vez has rezado y el miedo seguía ahí? Has pedido por alguien, por una situación que no sabes resolver, por una noticia que temes recibir. Y, al terminar, la preocupación continuaba.',
          'Quizá entonces te preguntaste si estabas rezando mal.',
          'Getsemaní nos invita a mirar esa experiencia junto a Jesús.'
        ]
      },
      {
        id: 'lugar',
        cita: 'Mc 14,32-42',
        titulo: 'Un lugar real y una experiencia cercana',
        parrafos: [
          'Al pie del monte de los Olivos, en Jerusalén, el huerto de Getsemaní y la basílica de la Agonía recuerdan la oración de Jesús antes de su pasión. La basílica también recibe el nombre de iglesia de las Naciones. Es uno de los lugares donde el peregrino puede detenerse a contemplar la humanidad de Jesús.',
          'Allí, el Evangelio de Marcos muestra a Jesús angustiado. Busca la compañía de Pedro, Santiago y Juan, les pide que permanezcan despiertos y se dirige al Padre. Desea que se aparte de él aquella hora y, al mismo tiempo, se entrega a su voluntad (Mc 14,32-42).'
        ]
      },
      {
        id: 'tal-como-estas',
        cita: 'Mc 14,36',
        titulo: 'Puedes acercarte a Dios tal como estás',
        parrafos: [
          'Al contemplar esta escena, podemos reconocer algo que consuela: sentir miedo no significa haber perdido la fe.',
          'Podemos rezar con la voz temblando. Podemos estar cansados, tener preguntas y desear que las cosas sean distintas. La oración puede comenzar precisamente ahí, donde ya no sabemos qué decir.',
          'No necesitas ordenar primero todo lo que llevas dentro para presentarte ante Dios. Puedes empezar con una frase sencilla: «Esto es lo que me pasa. Esto es lo que me duele».'
        ]
      },
      {
        id: 'compania',
        cita: 'Mc 14,33-34',
        titulo: 'También necesitamos compañía',
        parrafos: [
          'Jesús pide a sus amigos que permanezcan cerca. Ese gesto nos recuerda que necesitar a los demás forma parte de nuestra humanidad.',
          'A veces, acompañar a quien sufre consiste en sentarse a su lado, escuchar sin apresurarse a dar respuestas o llamar cuando han pasado los primeros días y casi todos han vuelto a sus ocupaciones.',
          'La fe también se hace visible en esa presencia discreta.'
        ]
      },
      {
        id: 'vida',
        cita: 'Mc 14,41-42',
        titulo: 'Llevar Getsemaní a nuestra vida',
        parrafos: [
          'Quizá hoy tu oración no termine con una gran sensación de paz. Puedes, aun así, haber dado un paso de confianza al compartir con Dios lo que te pesa.',
          'Confiar también puede tomar la forma de pedir ayuda, aceptar compañía y dejarte cuidar.'
        ]
      }
    ],
    guardar: 'Puedes tener miedo y seguir confiando en Dios.',
    // música de fondo: archivo audio/getsemani/musica.mp3 (si no está, suena la música generada)
    // version: súbela (2, 3, 4…) cada vez que cambies musica.mp3, para que los móviles no usen la antigua
    musica: { version: 2, titulo: 'Light of Gethsemane', autor: 'TokyoRifft', url: 'https://pixabay.com/music/ambient-light-of-gethsemane-470042/' },
    imagenes: {
      '00': { foco: '50% 55%', zoom: 1.12 },
      '02': { foco: '50% 40%', zoom: 1.10 },
      '05': { foco: '60% 45%', zoom: 1.10 }
    },
    oracion: [
      'Padre, tú conoces lo que hoy me preocupa.',
      'Ayúdame a hablarte con sinceridad,',
      'a pedir ayuda cuando la necesite',
      'y a estar cerca de quien se siente solo.',
      'Enséñame a confiar en ti, paso a paso.',
      'Amén.'
    ],
    lectura: { cita: 'Marcos 14,32-42', url: 'https://www.ewtn.com/es/biblia/53-marcos/14' },
    whatsapp: `*Getsemaní* · ¿Has rezado y el miedo seguía ahí? Jesús también pasó por esa noche.`
  },
  {
    id: 'emaus',
    numero: 2,
    publicar: '2026-10-29',
    activo: true,
    nombre: 'Emaús',
    titulo: 'Cuando te cuesta reconocer que Dios camina contigo',
    entradilla: 'Hay días en los que seguimos caminando, pero hemos perdido la ilusión.',
    ubicacion: 'El Qubeibeh · Camino de Jerusalén',
    coord: [31.8439, 35.1353],
    secciones: [
      {
        id: 'ilusion',
        cita: 'Lc 24,21',
        parrafos: [
          'Habías puesto mucho cariño en algo. Una relación, un proyecto, una tarea en la parroquia, una esperanza para tu familia. Pensabas que las cosas acabarían de otra manera.',
          'Y ahora te sorprendes diciendo: «Yo esperaba…».',
          'Así comienza también el camino interior de los discípulos de Emaús.'
        ]
      },
      {
        id: 'camino',
        cita: 'Lc 24,13-35',
        titulo: 'Un camino marcado por la decepción',
        parrafos: [
          'El Evangelio de Lucas cuenta que dos discípulos se alejaban de Jerusalén después de la muerte de Jesús. Mientras caminaban, hablaban de lo sucedido. Jesús se acercó y comenzó a caminar con ellos, pero no lo reconocieron.',
          'Él les preguntó de qué hablaban. Y ellos pudieron expresar su tristeza y aquella esperanza que parecía haberse roto: habían esperado que Jesús liberara a Israel (Lc 24,13-35).',
          'A veces, también nosotros miramos nuestra vida desde lo que no llegó a ser.'
        ]
      },
      {
        id: 'se-acerca',
        cita: 'Lc 24,15-16',
        titulo: 'Jesús se acerca antes de que lo reconozcan',
        parrafos: [
          'Hay un detalle que puede ayudarnos mucho: Jesús ya caminaba con ellos cuando todavía eran incapaces de reconocerlo.',
          'Podemos contemplar esa escena cuando sentimos a Dios lejos. Nuestra dificultad para percibir su presencia no tiene por qué ser la última palabra sobre nuestra relación con él.',
          'Hay etapas en las que rezamos sin entusiasmo, vamos a misa con el corazón cansado o seguimos ayudando a los demás sin encontrar consuelo. Podemos llevar también ese cansancio a la oración.',
          'El camino de Emaús nos invita a dejar abierta una posibilidad: quizá todavía no hemos comprendido todo lo que está sucediendo.'
        ]
      },
      {
        id: 'escucha',
        cita: 'Lc 24,17-27',
        titulo: 'Dios también escucha nuestras decepciones',
        parrafos: [
          'Jesús deja que los discípulos cuenten lo que llevan dentro. Después les ayuda a comprender las Escrituras y a mirar su historia desde una luz nueva.',
          'También nosotros necesitamos ese espacio para hablar con sinceridad.',
          'Podemos decirle a Dios: «Yo esperaba otra cosa». Esperaba que aquella persona mejorara. Que mi familia estuviera más unida. Que mi esfuerzo diera fruto. Que creer fuera más fácil.',
          'Nombrar una decepción puede ser el comienzo de una oración sincera.'
        ]
      },
      {
        id: 'mesa',
        cita: 'Lc 24,28-35',
        titulo: 'Una mesa en medio del camino',
        parrafos: [
          'Al llegar a la aldea, los discípulos invitan a Jesús a quedarse. Cuando se sienta con ellos, toma el pan, pronuncia la bendición, lo parte y se lo da. Entonces lo reconocen.',
          'La escena tiene una resonancia especial para nuestra vida eucarística: nos invita a acercarnos a la mesa del Señor con nuestra historia real, con lo que entendemos y con lo que todavía nos cuesta aceptar.',
          'Después del encuentro, los discípulos regresan a Jerusalén. Tienen algo que compartir. El camino que habían recorrido tristes se convierte en un camino de vuelta hacia los demás.'
        ]
      },
      {
        id: 'vida-emaus',
        cita: 'Lc 24,29',
        titulo: 'Llevar Emaús a nuestra vida',
        parrafos: [
          'Quizá hoy necesites hablar con alguien que sepa escucharte. Leer despacio este Evangelio. Acercarte a la Eucaristía con una decepción que llevas guardada desde hace tiempo.',
          'No hace falta fingir entusiasmo. Puedes empezar con una petición sencilla: «Señor, quédate conmigo. Ayúdame a reconocer tu presencia».'
        ]
      }
    ],
    guardar: 'Aunque hoy te cueste reconocerlo, puedes pedirle a Jesús que siga caminando contigo.',
    // música de fondo: archivo audio/emaus/musica.mp3 (si no está, suena la música generada)
    // volumen: 0.7 porque esta pieza tiene más ritmo y brillo; súbelo a 1 si la quieres más presente
    musica: { version: 1, volumen: 0.7, titulo: 'Emmaus – Did not our heart burn within us? (Luke 24) [Instrumental]', autor: 'Misselle', url: 'https://pixabay.com/music/modern-country-emmaus-did-not-our-heart-burn-within-us-luke-24-instrumental-498105/' },
    oracion: [
      'Señor Jesús,',
      'tú conoces mis esperanzas y mis decepciones.',
      'Escucha lo que todavía me cuesta expresar.',
      'Abre mi corazón a tu Palabra',
      'y mis ojos a tu presencia.',
      'Quédate conmigo',
      'y ayúdame a volver al encuentro de los demás.',
      'Amén.'
    ],
    lectura: { cita: 'Lucas 24,13-35', url: 'https://www.ewtn.com/es/biblia/51-lucas/24' },
    whatsapp: `*Emaús* · Jesús camina contigo, aunque todavía no lo reconozcas.`
  },
  {
    id: 'nazaret',
    numero: 3,
    publicar: '2026-11-01',
    activo: true,
    nombre: 'Nazaret',
    titulo: 'Cuando la vida te pide un paso que no habías previsto',
    entradilla: 'Puedes responder a Dios sin tener resueltas todas tus preguntas.',
    ubicacion: 'Basílica de la Anunciación · Galilea',
    coord: [32.7022, 35.2977],
    secciones: [
      {
        id: 'imprevisto',
        cita: 'Lc 1,34',
        parrafos: [
          'Tenías una idea de cómo iban a ser las cosas. Habías organizado tu tiempo y aprendido a moverte dentro de lo conocido. Entonces llegó una noticia, una responsabilidad o una decisión que cambió tus planes.',
          'Lo primero que apareció quizá fue una pregunta: «¿Cómo voy a hacerlo?».',
          'En Nazaret, el Evangelio nos acerca a María en un momento que transforma su vida. Su respuesta puede acompañarnos cuando necesitamos discernir un paso nuevo.'
        ]
      },
      {
        id: 'anuncio',
        cita: 'Lc 1,26-38',
        titulo: 'Un anuncio en medio de la vida',
        parrafos: [
          'Lucas sitúa la anunciación en Nazaret, una ciudad de Galilea. Gabriel es enviado a María, desposada con José. El saludo la turba; escucha el anuncio del nacimiento de Jesús y pregunta cómo sucederá. El ángel le habla de la acción del Espíritu Santo y María expresa su disponibilidad a la palabra de Dios (Lc 1,26-38).',
          'Su pregunta forma parte del encuentro. El relato permite contemplar una confianza que escucha y responde.'
        ]
      },
      {
        id: 'preguntas',
        cita: 'Lc 1,34',
        titulo: 'Hacer preguntas también es tomarse algo en serio',
        parrafos: [
          'A veces confundimos confiar con no preguntar. Por eso nos sentimos culpables cuando una decisión nos inquieta o necesitamos comprender mejor lo que se nos propone.',
          'La pregunta de María nos invita a expresar con sinceridad lo que no entendemos.',
          'Podemos rezar: «Señor, ayúdame a ver qué me estás pidiendo». También podemos pedir consejo, reunir información y reconocer nuestras posibilidades reales. La prudencia y la oración pueden ayudarse mutuamente.',
          'No todo lo inesperado debe interpretarse como una orden de Dios. Discernir requiere tiempo, libertad y atención a las consecuencias de nuestras decisiones.'
        ]
      },
      {
        id: 'confianza',
        cita: 'Lc 1,38',
        titulo: 'La confianza se concreta',
        parrafos: [
          'María ofrece una respuesta personal. Su disponibilidad tiene rostro, nombre y una vida concreta en la que habrá de desarrollarse.',
          'También nuestra respuesta a Dios toma forma en circunstancias precisas: cómo cuidamos a alguien, cómo asumimos una responsabilidad, cómo decimos una verdad difícil o cómo reconocemos que necesitamos ayuda.',
          'No siempre veremos el camino entero. Podemos intentar distinguir cuál es el siguiente paso bueno y posible.',
          'Ese paso puede ser aceptar una tarea. En otras ocasiones será poner un límite, compartir una carga o esperar hasta comprender mejor la situación.'
        ]
      },
      {
        id: 'recibir',
        cita: 'Lc 1,28',
        titulo: 'Recibir antes de responder',
        parrafos: [
          'El anuncio a María comienza con la iniciativa de Dios y con su cercanía. Al contemplarlo, podemos recordar que la vida cristiana nace de un don que recibimos.',
          'Antes de preguntarnos cuánto somos capaces de hacer, podemos detenernos a escuchar la Palabra y dejarnos acompañar por la comunidad.',
          'La oración nos ofrece ese espacio para descansar de la exigencia de resolverlo todo solos. Podemos reconocer el miedo y pedir luz sin apresurarnos a dar una respuesta que todavía no podemos sostener.'
        ]
      },
      {
        id: 'vida-nazaret',
        cita: 'Lc 1,37',
        titulo: 'Llevar Nazaret a nuestra vida',
        parrafos: [
          'Piensa en una decisión que tengas pendiente. Escribe qué te preocupa, qué información te falta y con quién podrías hablar.',
          'Después, pide al Señor claridad para elegir con libertad y amor. Un sí sincero necesita verdad; también necesita reconocer los propios límites.'
        ]
      }
    ],
    guardar: 'Puedes dar un paso de confianza sin conocer todavía todo el camino.',
    // música de fondo: archivo audio/nazaret/musica.mp3 · volumen 0.85 porque tiene momentos que crecen
    musica: { version: 1, volumen: 0.85, titulo: 'The Day the Angels Greeted Mary', autor: 'TokyoRifft', url: 'https://pixabay.com/music/ambient-the-day-the-angels-greeted-mary-460026/' },
    oracion: [
      'Señor,',
      'cuando mis planes cambien,',
      'ayúdame a escucharte.',
      'Dame libertad para preguntar,',
      'prudencia para discernir',
      'y valor para responder con amor.',
      'Que no me falten personas',
      'con quienes buscar tu voluntad.',
      'Amén.'
    ],
    lectura: { cita: 'Lucas 1,26-38', url: 'https://www.ewtn.com/es/biblia/51-lucas/1' },
    whatsapp: `*Nazaret* · Puedes decir sí a Dios sin conocer todavía todo el camino.`
  },
  {
    id: 'templo',
    numero: 4,
    publicar: '2026-11-08',
    activo: true,
    nombre: 'El Templo de Jerusalén',
    titulo: 'Cuando tu generosidad pasa inadvertida',
    entradilla: 'Dios conoce la historia que hay detrás de un gesto sencillo.',
    ubicacion: 'Explanada del Templo · Jerusalén',
    coord: [31.7781, 35.2354],
    // entrega 25 del documento «Tierra Santa · 40 entregas»
    secciones: [
      {
        id: 'intro-templo',
        cita: 'Mc 12,41',
        parrafos: [
          'Hay aportaciones que llaman la atención y otras que casi nadie ve. Una persona hace una donación importante; otra acompaña fielmente a un vecino. Alguien organiza un gran encuentro; otro se ocupa cada semana de una tarea pequeña.',
          'Cuando nuestra aportación parece modesta, podemos sentir que apenas cuenta. El episodio de la viuda en el Templo nos invita a revisar esa medida y a cuidar la dignidad de quienes dan.'
        ]
      },
      {
        id: 'templo-1',
        cita: 'Mc 12,38-44',
        titulo: 'Jesús se fija en una viuda',
        parrafos: [
          'Marcos cuenta que Jesús observa las ofrendas en el Templo de Jerusalén. Una viuda pobre deposita dos pequeñas monedas. Jesús llama la atención de sus discípulos sobre lo que ese gesto representa en su situación. Justo antes, el evangelista recoge la denuncia de Jesús contra quienes devoran los bienes de las viudas y aparentan piedad (Mc 12,38-44).',
          'Leer ambas escenas juntas nos ayuda a contemplar la entrega de la mujer y a escuchar la denuncia de la explotación.'
        ]
      },
      {
        id: 'templo-2',
        cita: 'Mc 12,43-44',
        titulo: 'Mirar más allá de la cantidad',
        parrafos: [
          'Una misma cantidad de dinero puede tener un significado muy diferente según las circunstancias de quien la ofrece. Algo parecido sucede con el tiempo, las fuerzas o la disponibilidad.',
          'Por eso conviene evitar comparaciones apresuradas. Una persona con responsabilidades de cuidado quizá solo puede participar de vez en cuando. Otra puede dedicar varias horas. Ambas merecen ser escuchadas y encontrar un lugar real en la comunidad.',
          'Agradecer con justicia requiere atención a las personas, especialmente a aquellas cuyos esfuerzos suelen permanecer ocultos. No siempre sabremos todo lo que cuesta un gesto; podemos recibirlo con respeto.'
        ]
      },
      {
        id: 'templo-3',
        cita: 'Mc 12,38-40',
        titulo: 'La generosidad necesita libertad',
        parrafos: [
          'Este pasaje no debe utilizarse para presionar a quien tiene pocos recursos ni para pedir que descuide su alimentación, su vivienda o sus responsabilidades familiares. La denuncia que lo precede nos obliga a tomar en serio ese riesgo.',
          'Una comunidad responsable explica con claridad sus necesidades, administra con transparencia y respeta la libertad de dar. También reconoce cuándo una persona necesita recibir apoyo.',
          'Quien ofrece tiempo merece el mismo respeto. Poder decir «hasta aquí puedo» ayuda a sostener el compromiso y evita que la generosidad se convierta en una exigencia silenciosa.'
        ]
      },
      {
        id: 'templo-4',
        cita: 'Mc 12,44',
        titulo: 'Dar sin convertirlo todo en reconocimiento',
        parrafos: [
          'Es humano agradecer que alguien vea nuestro esfuerzo. Podemos expresar esa necesidad y hablar cuando existe una falta continuada de consideración.',
          'Al mismo tiempo, la fe nos invita a confiar en que el valor de un gesto no desaparece porque pase inadvertido. Podemos ofrecerlo al Señor sin llevar una cuenta permanente de aplausos.',
          'Esa libertad se aprende despacio. Quizá hoy consista en hacer un bien sencillo y en reconocer el bien que otra persona lleva tiempo realizando. Cuando agradecemos con atención, ayudamos a construir una comunidad donde nadie sea tratado como una función anónima.'
        ]
      },
      {
        id: 'vida-templo',
        cita: 'Mc 12,42',
        titulo: 'Llevar el Templo a nuestra vida',
        parrafos: [
          'Agradece una aportación que suele pasar desapercibida. Si deseas colaborar con dinero o tiempo, decide una cantidad o dedicación que sea libre y responsable. Si necesitas ayuda, permite que la comunidad lo sepa.'
        ]
      }
    ],
    guardar: 'La generosidad florece cuando hay libertad, gratitud y cuidado de las personas.',
    // música de fondo: archivo audio/templo/musica.mp3 (serie «Sounds of the Eternal Land»)
    musica: { version: 1, volumen: 0.9, titulo: 'Shadows of the Temple Mount', autor: 'jakob_welik', url: 'https://pixabay.com/music/world-eretz-gedolahsounds-of-the-eternal-land-shadows-of-the-temple-mount-411195/' },
    oracion: [
      'Señor,',
      'recibe nuestros pequeños gestos.',
      'Enséñanos a dar con libertad,',
      'a agradecer con atención',
      'y a proteger a quienes son vulnerables.',
      'Que nadie quede olvidado en nuestra comunidad.',
      'Amén.'
    ],
    lectura: { cita: 'Marcos 12,38-44', url: 'https://www.ewtn.com/es/biblia/53-marcos/12' },
    whatsapp: `*El Templo de Jerusalén* · Lo que das en silencio, Dios lo ve.`
  },
  {
    id: 'dominus-flevit',
    numero: 5,
    publicar: '2026-11-15',
    activo: true,
    nombre: 'Dominus Flevit',
    titulo: 'Cuando el dolor del mundo te deja sin palabras',
    entradilla: 'La compasión puede encontrar un gesto incluso cuando faltan las palabras.',
    ubicacion: 'Monte de los Olivos · Jerusalén',
    coord: [31.7786, 35.2425],
    // entrega 22 del documento «Tierra Santa · 40 entregas»
    secciones: [
      {
        id: 'intro-dominus-flevit',
        cita: 'Lc 19,41',
        parrafos: [
          'Hay noticias que nos dejan inmóviles. Vemos sufrimiento y sentimos una mezcla de tristeza, rabia e impotencia. Después llegan otras imágenes, otras conversaciones y la obligación de continuar con nuestro día.',
          '¿Cómo mantener un corazón sensible sin quedar desbordados? ¿Cómo rezar cuando no sabemos qué decir? El santuario de Dominus Flevit nos acerca a una escena en la que Jesús también llora.'
        ]
      },
      {
        id: 'dominus-flevit-1',
        cita: 'Lc 19,41-44',
        titulo: 'Jesús contempla Jerusalén',
        parrafos: [
          'Dominus Flevit, cuyo nombre significa «el Señor lloró», se encuentra en el monte de los Olivos. Conmemora el llanto de Jesús sobre Jerusalén. Lucas cuenta que, al acercarse y ver la ciudad, Jesús llora por ella y lamenta que no haya reconocido el camino de la paz (Lc 19,41-44).',
          'Podemos detenernos ante esa escena y confiar al Señor el dolor que nos cuesta expresar.'
        ]
      },
      {
        id: 'dominus-flevit-2',
        cita: 'Lc 19,41',
        titulo: 'Las lágrimas tienen lugar en la oración',
        parrafos: [
          'A veces creemos que para rezar debemos encontrar enseguida una frase de esperanza. Pero hay momentos en los que solo podemos nombrar a una persona o permanecer en silencio. También podemos llevar ante Dios nuestras preguntas.',
          'Llorar no nos excluye de la fe. El dolor necesita espacio, tiempo y compañía. Si una noticia toca una herida propia, hablar con alguien cercano puede ayudarnos a reconocer qué está ocurriendo dentro de nosotros.',
          'Podemos orar con una petición sencilla por quienes sufren, por quienes los cuidan y por quienes tienen responsabilidad para detener el daño. No necesitamos explicar todo el sufrimiento para acercarnos a Dios.'
        ]
      },
      {
        id: 'dominus-flevit-3',
        cita: 'Lc 19,42',
        titulo: 'Cuidar la forma de informarnos',
        parrafos: [
          'Seguir una noticia constantemente puede aumentar nuestra angustia sin mejorar nuestra capacidad de ayudar. Conviene elegir fuentes fiables, evitar difundir imágenes o rumores sin comprobar y reservar momentos de descanso.',
          'Ese cuidado puede permitirnos mantener una atención más constante. También podemos escuchar a quienes conocen de cerca la situación y aprender qué apoyo resulta realmente útil.',
          'Las personas que sufren tienen historias, relaciones y una dignidad que merece respeto. Al hablar de ellas, podemos evitar convertir su dolor en una discusión donde lo único que buscamos sea imponernos.'
        ]
      },
      {
        id: 'dominus-flevit-4',
        cita: 'Lc 19,42',
        titulo: 'Dar forma a la compasión',
        parrafos: [
          'Quizá puedas colaborar con una entidad seria, acompañar a alguien afectado o participar en una iniciativa de ayuda. Otras veces tu gesto será escribir una palabra de cercanía y sostener una oración fiel.',
          'Conviene elegir algo proporcionado a nuestras posibilidades. No podemos responder a todas las necesidades, pero sí comprometernos con alguna de manera responsable.',
          'La paz también pide revisar nuestro modo de hablar en lo cercano. Humillar, extender rumores o alimentar desprecio deteriora las relaciones. Podemos defender una convicción con firmeza y conservar el respeto debido a las personas.'
        ]
      },
      {
        id: 'vida-dominus-flevit',
        cita: 'Lc 19,41',
        titulo: 'Llevar Dominus Flevit a nuestra vida',
        parrafos: [
          'Elige una preocupación que te esté pesando. Dedica un momento a rezar por las personas afectadas. Después identifica una acción útil a tu alcance y un límite saludable en tu consumo de noticias.'
        ]
      }
    ],
    guardar: 'La compasión se vuelve fecunda cuando encuentra una forma concreta de cuidar.',
    // música de fondo: archivo audio/dominus-flevit/musica.mp3 (serie «Sounds of the Eternal Land»)
    musica: { version: 1, volumen: 0.85, titulo: 'The Silence of Jerusalem at Night', autor: 'jakob_welik', url: 'https://pixabay.com/music/world-eg-sounds-of-the-eternal-land-the-silence-of-jerusalem-at-night-411194/' },
    oracion: [
      'Señor Jesús,',
      'recibe nuestro dolor por el mundo.',
      'Protege a quienes sufren,',
      'fortalece a quienes los cuidan',
      'y guía a quienes pueden construir la paz.',
      'Muéstranos qué gesto podemos ofrecer hoy.',
      'Amén.'
    ],
    lectura: { cita: 'Lucas 19,41-44', url: 'https://www.ewtn.com/es/biblia/51-lucas/19' },
    whatsapp: `*Dominus Flevit* · Jesús también lloró ante el dolor del mundo.`
  },
  {
    id: 'siquen',
    numero: 6,
    publicar: '2026-11-22',
    activo: true,
    nombre: 'Siquén',
    titulo: 'Cuando necesitas renovar tu decisión de seguir a Dios',
    entradilla: 'Una decisión de fe puede renovarse en la vida que tienes hoy.',
    ubicacion: 'Tell Balata · Samaría',
    coord: [32.2133, 35.2817],
    // entrega 40 del documento «Tierra Santa · 40 entregas»
    secciones: [
      {
        id: 'intro-siquen',
        cita: 'Jos 24,1',
        parrafos: [
          'Hay palabras que dijimos con mucha convicción y que después quedaron cubiertas por la costumbre. Seguimos adelante, pero apenas nos detenemos a preguntar qué lugar ocupa Dios en nuestras decisiones. La rutina puede sostener lo bueno y también ocultar una relación que necesita atención.',
          'Siquén nos invita a recordar el bien recibido y a responder de nuevo. Esta última parada de la recopilación abre una pregunta que puede acompañarnos más allá del documento: cómo queremos seguir caminando con el Señor.'
        ]
      },
      {
        id: 'siquen-1',
        cita: 'Jos 24,1-28',
        titulo: 'Una asamblea para renovar la alianza',
        parrafos: [
          'Josué reúne a las tribus de Israel en Siquén, también escrito Siquem. Recuerda la acción de Dios en su historia y llama al pueblo a servir al Señor con fidelidad, abandonando otros dioses. El pueblo expresa su decisión de continuar en la alianza (Jos 24,1-28).',
          'El relato pertenece a la historia de Israel. Los cristianos podemos leerlo con respeto y preguntarnos cómo renovar nuestra respuesta al Dios que se nos da a conocer en Jesucristo.'
        ]
      },
      {
        id: 'siquen-2',
        cita: 'Jos 24,2-13',
        titulo: 'Recordar antes de prometer',
        parrafos: [
          'A veces comenzamos una renovación haciendo una lista de obligaciones. Pero puede ser más fecundo detenernos primero en lo que hemos recibido: personas que nos acompañaron, una reconciliación o una palabra que sostuvo nuestra esperanza.',
          'La gratitud ayuda a que nuestra respuesta nazca de una relación. Podemos reconocer también las heridas y preguntas que siguen abiertas. Recordar la fidelidad de Dios no exige presentar nuestra historia como si todo hubiera sido fácil.',
          'Una oración sencilla puede reunir ambas cosas: agradecer un bien concreto y confiar al Señor una dificultad que continúa.'
        ]
      },
      {
        id: 'siquen-3',
        cita: 'Jos 24,14-15',
        titulo: 'Revisar qué dirige nuestras decisiones',
        parrafos: [
          'Podemos afirmar que Dios es importante y, sin darnos cuenta, dejar que otras cosas gobiernen nuestras elecciones. La aprobación de los demás, el deseo de control o la comodidad pueden ocupar un lugar excesivo.',
          'Conviene mirar situaciones concretas. ¿Qué nos lleva a callar una verdad necesaria? ¿Qué nos impide compartir? ¿Qué estamos defendiendo cuando reaccionamos con tanta dureza?',
          'Estas preguntas no buscan alimentar una culpa permanente. Pueden ayudarnos a reconocer una necesidad de conversión y a pedir la gracia para actuar de otra manera. El sacramento de la reconciliación ofrece un espacio para volver al Señor y recibir su perdón.'
        ]
      },
      {
        id: 'siquen-4',
        cita: 'Jos 24,24-25',
        titulo: 'Una respuesta que pueda vivirse',
        parrafos: [
          'Renovar la fe no requiere prometer muchos cambios de golpe. Podemos elegir un compromiso concreto que cuide nuestra relación con Dios y con los demás: un tiempo de oración, una participación más consciente en la Eucaristía o una reconciliación que necesite preparación.',
          'Después conviene revisar cómo va, con humildad. Si tropezamos, podemos reconocerlo, buscar ayuda y retomar el camino. La perseverancia crece cuando dejamos de depender únicamente del entusiasmo inicial.',
          'La comunidad nos recuerda que nuestra respuesta personal forma parte de una historia compartida. Seguimos aprendiendo a creer, celebrar y amar junto a otros.'
        ]
      },
      {
        id: 'vida-siquen',
        cita: 'Jos 24,15',
        titulo: 'Llevar Siquén a nuestra vida',
        parrafos: [
          'Agradece un don recibido, reconoce algo que necesite cambiar y elige un compromiso posible para el próximo mes. Escribe cuándo lo revisarás y con quién podrías compartir el camino.'
        ]
      }
    ],
    guardar: 'Volver a elegir a Dios puede empezar por un sí pequeño que se convierte en vida.',
    // música de fondo: archivo audio/siquen/musica.mp3 (serie «Sounds of the Eternal Land»)
    musica: { version: 1, volumen: 0.7, titulo: 'The Great Promise', autor: 'jakob_welik', url: 'https://pixabay.com/music/world-eretz-gedolah-sounds-of-the-eternal-land-the-great-promise-411188/' },
    oracion: [
      'Señor,',
      'gracias por caminar con nosotros.',
      'Renueva nuestra fe,',
      'ordena nuestros deseos',
      'y ayúdanos a responder con libertad.',
      'Que el camino recorrido dé fruto en una vida que ama.',
      'Amén.'
    ],
    lectura: { cita: 'Josué 24,1-28', url: 'https://www.ewtn.com/es/biblia/45-josue/24' },
    whatsapp: `*Siquén* · Hoy puedes volver a elegir a Dios.`
  },
  {
    id: 'carmelo',
    numero: 7,
    publicar: '2026-11-29',
    activo: true,
    nombre: 'El monte Carmelo',
    titulo: 'Cuando necesitas detenerte para volver a escuchar',
    entradilla: 'Un tiempo de recogimiento puede ayudarte a reconocer qué merece tu atención.',
    ubicacion: 'El Muhraqa · Monte Carmelo',
    coord: [32.6625, 35.0855],
    // entrega 37 del documento «Tierra Santa · 40 entregas»
    secciones: [
      {
        id: 'intro-carmelo',
        cita: '1 Re 18,42',
        parrafos: [
          'El día puede llenarse de conversaciones, noticias y asuntos pendientes. Incluso cuando todo queda en silencio, la cabeza sigue repasando lo que falta. Nos cuesta detenernos porque sentimos que siempre deberíamos estar resolviendo algo.',
          'El monte Carmelo nos acerca a Elías en oración y en espera. Su actitud nos invita a reservar un espacio para volver a Dios y mirar con mayor atención lo que sucede.'
        ]
      },
      {
        id: 'carmelo-1',
        cita: '1 Re 18,41-46',
        titulo: 'Elías espera la lluvia',
        parrafos: [
          'En el primer libro de los Reyes, Elías sube al Carmelo, se inclina hacia tierra y envía repetidamente a su criado a mirar hacia el mar. Finalmente aparece una nube pequeña, y después llega la lluvia (1 Re 18,41-46).',
          'Esta escena pertenece al Carmelo. El encuentro de Elías con Dios en el susurro de una brisa suave se sitúa en el Horeb, en otro capítulo. Conviene distinguir ambos relatos al hablar de la oración del profeta.'
        ]
      },
      {
        id: 'carmelo-2',
        cita: '1 Re 18,42',
        titulo: 'Hacer un lugar para detenerse',
        parrafos: [
          'Podemos comenzar con un tiempo breve y concreto. Elegir una silla, dejar el teléfono fuera de alcance y leer unas líneas de la Escritura ayuda a dar forma a ese momento.',
          'No es necesario conseguir una mente vacía. Cuando aparezca una preocupación, podemos reconocerla, presentarla a Dios y regresar con suavidad al texto o a una oración sencilla.',
          'Algunos días habrá serenidad; otros, distracción. La práctica puede ayudarnos a descubrir qué ocupa nuestra atención y qué necesitamos ordenar, sin convertir cada momento de oración en un examen de rendimiento.'
        ]
      },
      {
        id: 'carmelo-3',
        cita: '1 Re 18,43',
        titulo: 'Escuchar con los pies en la tierra',
        parrafos: [
          'La oración no nos separa de nuestras responsabilidades. Puede ayudarnos a distinguir entre lo urgente, lo importante y aquello que estamos intentando controlar sin que dependa de nosotros.',
          'Después de rezar, quizá convenga hacer una llamada, pedir perdón o descansar. Un paso concreto permite que el recogimiento continúe dando fruto en la vida cotidiana.',
          'Tampoco necesitamos interpretar cualquier detalle como una señal divina. El discernimiento pide prudencia, coherencia con la Escritura y, cuando haga falta, consejo. Escuchar a Dios incluye reconocer nuestras limitaciones para comprenderlo todo.'
        ]
      },
      {
        id: 'carmelo-4',
        cita: '1 Re 18,44',
        titulo: 'Reconocer lo pequeño sin forzarlo',
        parrafos: [
          'En el relato aparece una nube pequeña antes de la lluvia. Podemos recibir esa imagen como una invitación a prestar atención a los comienzos discretos: una conversación más sincera, un deseo de reconciliación o una nueva disponibilidad para servir.',
          'Son experiencias que merecen cuidado, aunque no permitan predecir el futuro. Podemos agradecerlas y colaborar con el bien que hacen posible.',
          'Para los cristianos, escuchar la Palabra encuentra su centro en Jesucristo. Volver al Evangelio y compartir la oración de la Iglesia nos ayuda a que el silencio tenga una orientación y alimente el amor.'
        ]
      },
      {
        id: 'vida-carmelo',
        cita: '1 Re 18,44',
        titulo: 'Llevar el Carmelo a nuestra vida',
        parrafos: [
          'Reserva cinco minutos para leer y rezar sin pantallas. Al terminar, escribe una sola cosa que necesite tu atención y elige un paso sencillo para cuidarla.'
        ]
      }
    ],
    guardar: 'Detenernos ante Dios puede ayudarnos a volver a la vida con una atención más libre.',
    // música de fondo: archivo audio/carmelo/musica.mp3 (serie «Sounds of the Eternal Land»)
    musica: { version: 1, volumen: 0.85, titulo: 'Mount Carmel at Dusk', autor: 'jakob_welik', url: 'https://pixabay.com/music/world-eretz-gedolah-sounds-of-the-eternal-land-mount-carmel-at-dusk-411193/' },
    oracion: [
      'Señor,',
      'recibe el ruido que llevo dentro.',
      'Ayúdame a escuchar tu Palabra,',
      'a reconocer mis límites',
      'y a cuidar los pequeños comienzos del bien.',
      'Que mi oración dé fruto en el amor cotidiano.',
      'Amén.'
    ],
    lectura: { cita: '1 Reyes 18,41-46', url: 'https://www.ewtn.com/es/biblia/4-1-reyes/18' },
    whatsapp: `*El monte Carmelo* · Una nube pequeña anunció la lluvia. Detente y escucha.`
  },
  {
    id: 'sinai',
    numero: 8,
    publicar: '2026-12-06',
    activo: true,
    nombre: 'El desierto del Sinaí',
    titulo: 'Cuando la libertad da miedo y añoras lo conocido',
    entradilla: 'Aprender a vivir de otra manera requiere apoyo, decisiones y tiempo.',
    ubicacion: 'Monte Sinaí · Península del Sinaí',
    coord: [28.5394, 33.9753],
    // entrega 39 del documento «Tierra Santa · 40 entregas»
    secciones: [
      {
        id: 'intro-sinai',
        cita: 'Éx 16,3',
        parrafos: [
          'Has dejado atrás una situación que te hacía daño o una costumbre que limitaba tu vida. Al principio sentiste alivio. Después llegaron dificultades nuevas, y lo conocido empezó a parecer más sencillo de lo que realmente había sido.',
          'A veces la memoria selecciona los momentos cómodos y borra el precio que pagábamos por ellos. El camino de Israel por el desierto nos permite reconocer esa tensión entre la libertad recibida y el aprendizaje que todavía queda por hacer.'
        ]
      },
      {
        id: 'sinai-1',
        cita: 'Éx 16,1-18',
        titulo: 'Un pueblo aprende a caminar',
        parrafos: [
          'En Éxodo 16, el pueblo siente hambre y añora el alimento de Egipto. Dios le da el maná y le enseña a recogerlo según sus indicaciones. El episodio se sitúa en el desierto de Sin, entre Elín y Sinaí. Más adelante, Israel llega al desierto del Sinaí y recibe la propuesta de la alianza (Ex 19,1-8).',
          'Distinguimos ambos lugares: el relato del maná ocurre durante el camino hacia el Sinaí. Esta entrega contempla ese recorrido por las tierras bíblicas.'
        ]
      },
      {
        id: 'sinai-2',
        cita: 'Éx 16,2-4',
        titulo: 'Escuchar la necesidad real',
        parrafos: [
          'El pueblo tiene hambre. Reconocer la necesidad concreta impide reducir toda dificultad a una falta de confianza. También nosotros necesitamos medios para sostener un cambio: apoyo, organización y unas condiciones posibles.',
          'Si una decisión buena nos está resultando difícil, podemos preguntar qué falta. Quizá necesitamos aprender algo, repartir una carga o encontrar un recurso que todavía desconocemos.',
          'Pedir esa ayuda forma parte del camino. La libertad se fortalece cuando contamos con relaciones que respetan nuestras decisiones y nos permiten afrontar la realidad sin volver a una dependencia dañina.'
        ]
      },
      {
        id: 'sinai-3',
        cita: 'Éx 16,3',
        titulo: 'Revisar la nostalgia',
        parrafos: [
          'Recordar el pasado puede dar consuelo, pero conviene mirarlo completo. Podemos escribir qué echamos de menos y qué nos hizo decidir el cambio. Ambas cosas pertenecen a nuestra historia.',
          'La dificultad presente no demuestra por sí sola que la decisión fuera equivocada. Tampoco debemos sostener una elección sin revisarla cuando aparecen datos importantes. Discernir requiere atender a la verdad de la situación y buscar consejo prudente.',
          'Podemos preguntarnos qué paso nos acerca hoy a una vida más responsable, libre y capaz de amar. A veces será perseverar; otras, ajustar el camino o pedir una ayuda distinta.'
        ]
      },
      {
        id: 'sinai-4',
        cita: 'Éx 19,1-8',
        titulo: 'La libertad aprende a cuidar',
        parrafos: [
          'La alianza del Sinaí une al pueblo con Dios y orienta su vida compartida. Esa dimensión nos recuerda que la libertad tiene consecuencias en las relaciones: cómo tratamos a otros, qué acuerdos respetamos y qué responsabilidades asumimos.',
          'Desde la fe cristiana, miramos a Jesús para aprender una libertad que se entrega en el amor. El padrenuestro nos enseña además a pedir el pan de cada día: podemos confiar lo necesario a Dios y colaborar para que llegue a todos.',
          'No necesitamos resolver todo el futuro hoy. Sí podemos cuidar la decisión concreta que tenemos delante.'
        ]
      },
      {
        id: 'vida-sinai',
        cita: 'Éx 16,4',
        titulo: 'Llevar el Sinaí a nuestra vida',
        parrafos: [
          'Piensa en un cambio que estés atravesando. Escribe qué apoyo necesitas para sostenerlo y qué parte del pasado conviene recordar con más verdad. Elige un paso posible para esta semana.'
        ]
      }
    ],
    guardar: 'La libertad crece cuando aprendemos a cuidar el paso de hoy.',
    oracion: [
      'Dios que acompañas a tu pueblo,',
      'sostén nuestros caminos de libertad.',
      'Ayúdanos a reconocer lo que necesitamos,',
      'a pedir apoyo',
      'y a decidir con verdad.',
      'Danos hoy el pan y la confianza para seguir.',
      'Amén.'
    ],
    lectura: { cita: 'Éxodo 16,1-18 y 19,1-8', url: 'https://www.vatican.va/content/bibbia/es/antico-testamento/pentateuco/esodo/capitolo-16.index.html' },
    whatsapp: `*El desierto del Sinaí* · La libertad también se aprende. Cuida el paso de hoy.`
  },
  {
    id: 'ain-karem',
    numero: 9,
    publicar: '2026-12-13',
    activo: true,
    nombre: 'Ain Karem',
    titulo: 'Cuando te cuesta alegrarte por lo bueno que les pasa a otros',
    entradilla: 'La alegría de otra persona también puede ensanchar tu corazón.',
    ubicacion: 'Iglesia de la Visitación · Montaña de Judá',
    coord: [31.7645, 35.1583],
    // entrega 15 del documento «Tierra Santa · 40 entregas»
    secciones: [
      {
        id: 'intro-ain-karem',
        cita: 'Lc 1,39',
        parrafos: [
          'Alguien cuenta una buena noticia y tú sonríes. Sin embargo, por dentro aparece una punzada. Esa reconciliación, ese nacimiento o esa compañía te recuerda algo que tú sigues esperando. Puedes alegrarte por el otro y sentir tristeza por ti al mismo tiempo.',
          'Reconocerlo con sinceridad ayuda más que castigarte. El corazón necesita aprender a recibir el bien sin convertir cada historia en una comparación. La visita de María a Isabel nos ofrece una escena para empezar ese aprendizaje.'
        ]
      },
      {
        id: 'ain-karem-1',
        cita: 'Lc 1,39-56',
        titulo: 'Una casa donde se reconoce el don',
        parrafos: [
          'Ain Karem está vinculado por la tradición cristiana a la Visitación. Lucas habla de una población de la montaña de Judá, sin nombrarla. María entra en casa de Zacarías y saluda a Isabel. Esta reconoce, movida por el Espíritu, la bendición que María lleva consigo. María responde alabando a Dios (Lc 1,39-56).',
          'El encuentro permite que cada una reconozca la acción de Dios en la vida de la otra. La conversación se convierte en gratitud.'
        ]
      },
      {
        id: 'ain-karem-2',
        cita: 'Lc 1,40-41',
        titulo: 'Escuchar sin llevarlo todo a nuestra historia',
        parrafos: [
          'A veces, cuando alguien comparte algo importante, respondemos contando enseguida lo que nos pasó a nosotros. No siempre lo hacemos por egoísmo. Quizá queremos demostrar que comprendemos. Pero la otra persona puede quedarse sin espacio para terminar.',
          'Podemos aprender a preguntar, a dejar un silencio y a escuchar hasta el final. Una visita se vuelve un regalo cuando quien nos recibe siente que su vida merece atención.',
          'También conviene preguntar antes de aconsejar. Hay noticias que necesitan una celebración tranquila; otras piden simplemente compañía. No tenemos que ocupar el centro de todos los encuentros para ser queridos.'
        ]
      },
      {
        id: 'ain-karem-3',
        cita: 'Lc 1,42-45',
        titulo: 'La comparación estrecha la mirada',
        parrafos: [
          'La vida ajena suele mostrarnos una parte de su historia. Desconocemos muchas de sus noches, esfuerzos y heridas. Compararla con toda nuestra vida resulta injusto para ambos.',
          'Si una buena noticia te duele, puedes poner ese dolor ante Dios sin avergonzarte. Después, cuando puedas, ofrecer una palabra sincera: «Me alegro de que estés acompañado» o «Gracias por contármelo». No hace falta exagerar el entusiasmo ni negar lo que estás viviendo.',
          'La gratitud puede crecer despacio. Quizá hoy solo puedas reconocer que el bien recibido por otro merece ser cuidado. Ese pequeño reconocimiento ya abre una puerta.'
        ]
      },
      {
        id: 'ain-karem-4',
        cita: 'Lc 1,56',
        titulo: 'Visitar también es dejarse encontrar',
        parrafos: [
          'En una comunidad cristiana todos necesitamos dar y recibir. Quien suele acompañar puede necesitar que alguien lo escuche. Quien está pasando una dificultad sigue teniendo cosas valiosas que compartir.',
          'Una llamada, una conversación después de misa o una visita acordada pueden ayudarnos a salir del aislamiento. Lo importante es acercarnos con respeto, sin imponer horarios ni exigir confidencias. La cercanía nace cuando hay libertad para abrir la puerta y también para decir que hoy hace falta descansar.'
        ]
      },
      {
        id: 'vida-ain-karem',
        cita: 'Lc 1,46-47',
        titulo: 'Llevar Ain Karem a nuestra vida',
        parrafos: [
          'Piensa en alguien que haya recibido una buena noticia. Escríbele una frase concreta de alegría o agradecimiento. Si también hay tristeza en ti, reserva otro momento para hablar de ella con una persona de confianza.'
        ]
      }
    ],
    guardar: 'Celebrar el bien de otro puede enseñarnos a reconocer los dones de Dios.',
    oracion: [
      'Señor,',
      'libera mi mirada de la comparación.',
      'Enséñame a escuchar con atención,',
      'a compartir la alegría',
      'y a confiarte lo que todavía me duele.',
      'Haz de mis visitas un lugar de encuentro.',
      'Amén.'
    ],
    lectura: { cita: 'Lucas 1,39-56', url: 'https://www.ewtn.com/es/biblia/51-lucas/1' },
    whatsapp: `*Ain Karem* · María e Isabel se alegran la una por la otra. Celebra hoy el bien ajeno.`
  },
  {
    id: 'betesda',
    numero: 10,
    publicar: '2026-12-20',
    activo: true,
    nombre: 'Betesda',
    titulo: 'Cuando llevas demasiado tiempo esperando',
    entradilla: 'Tu vida merece atención también cuando la dificultad se prolonga.',
    ubicacion: 'Piscina de Betesda · Jerusalén',
    coord: [31.7813, 35.2366],
    // entrega 13 del documento «Tierra Santa · 40 entregas»
    secciones: [
      {
        id: 'intro-betesda',
        cita: 'Jn 5,5',
        parrafos: [
          'Al principio, todos preguntaban. Había llamadas, ofrecimientos y palabras de ánimo. Pero pasan los meses, la situación continúa y las conversaciones se hacen más cortas.',
          'Quizá tú mismo has dejado de contar cómo estás. Te parece que repites siempre lo mismo o temes cansar a los demás.',
          'En Jerusalén, junto a la piscina de Betesda, el Evangelio nos presenta a un hombre cuya enfermedad llevaba mucho tiempo acompañándolo.'
        ]
      },
      {
        id: 'betesda-1',
        cita: 'Jn 5,1-9',
        titulo: 'Jesús se acerca a una espera larga',
        parrafos: [
          'Juan sitúa la escena junto a la Puerta de las Ovejas, en una piscina con cinco soportales. Allí había muchos enfermos. Uno de ellos llevaba treinta y ocho años enfermo.',
          'Jesús lo ve, conoce la duración de su situación y le pregunta si quiere quedar sano. El hombre responde explicando que no tiene a nadie que lo introduzca en la piscina. Jesús le manda levantarse, tomar su camilla y caminar; el relato narra su curación (Jn 5,1-9).',
          'La escena permite detenernos en una necesidad que el hombre expresa: le falta quien lo ayude.'
        ]
      },
      {
        id: 'betesda-2',
        cita: 'Jn 5,5-6',
        titulo: 'El tiempo no hace menos importante a una persona',
        parrafos: [
          'Cuando una situación dura mucho, podemos acostumbrarnos a ella. Corremos el riesgo de dejar de percibir lo que cuesta a quien la vive.',
          'La enfermedad prolongada, la dependencia o la soledad requieren una atención que se renueve. La persona sigue teniendo algo que decir, aunque su dificultad se parezca a la del mes pasado.',
          'Podemos preguntar cómo está hoy, qué ha cambiado y qué necesita. Escuchar de nuevo es reconocer que su vida continúa siendo importante para nosotros.'
        ]
      },
      {
        id: 'betesda-3',
        cita: 'Jn 5,6',
        titulo: 'Ayudar sin convertirlo todo en una exigencia',
        parrafos: [
          'La pregunta de Jesús no debe utilizarse para culpar a quien sigue enfermo. El relato anuncia una acción suya, no una técnica que podamos reproducir mediante suficiente voluntad.',
          'A veces hacemos daño con frases como «tienes que poner más de tu parte», sin conocer el esfuerzo que ya realiza la otra persona.',
          'Acompañar pide escuchar sus posibilidades reales, respetar sus decisiones y colaborar en lo que necesite. Puede ser una visita, un traslado, una gestión o una ayuda profesional adecuada.',
          'La oración puede acompañar esos cuidados y sostenernos en ellos.'
        ]
      },
      {
        id: 'betesda-4',
        cita: 'Jn 5,7',
        titulo: 'Cuidar sin prometer lo que no sabemos',
        parrafos: [
          'El Evangelio narra una curación. Nuestra responsabilidad al acompañar a alguien incluye no prometerle que su situación tendrá el mismo desenlace.',
          'Podemos comprometernos con algo verdadero: llamar, regresar, escuchar o ayudar a buscar recursos.',
          'También quienes cuidan necesitan apoyo. Repartir las tareas y reconocer el agotamiento favorece una presencia más estable y respetuosa.',
          'La fidelidad se construye con compromisos posibles, no con ofrecimientos que después no podemos mantener.'
        ]
      },
      {
        id: 'vida-betesda',
        cita: 'Jn 5,8',
        titulo: 'Llevar Betesda a nuestra vida',
        parrafos: [
          'Piensa en alguien cuya dificultad se haya prolongado. Puedes contactar con esa persona y preguntarle qué le ayudaría esta semana.',
          'Si eres tú quien está esperando, intenta nombrar una necesidad concreta ante alguien de confianza.',
          'También puedes rezar con estas palabras: «Señor, sigo aquí. Ayúdame a encontrar compañía para este tramo».'
        ]
      }
    ],
    guardar: 'El tiempo que llevas sufriendo no disminuye el valor de tu vida.',
    oracion: [
      'Señor Jesús,',
      'mira a quienes esperan desde hace tiempo.',
      'Ayúdanos a escuchar',
      'sin cansarnos de la fragilidad.',
      'Danos constancia para acompañar',
      'y humildad para pedir apoyo.',
      'Que nadie se sienta olvidado',
      'porque su dificultad todavía no termina.',
      'Amén.'
    ],
    lectura: { cita: 'Juan 5,1-9', url: 'https://www.ewtn.com/es/biblia/43-juan/5' },
    whatsapp: `*Betesda* · Treinta y ocho años esperando, y Jesús se detuvo ante él.`
  },
  {
    id: 'belen',
    numero: 11,
    publicar: '2026-12-25',
    activo: true,
    nombre: 'Belén',
    titulo: 'Cuando piensas que lo que haces es demasiado pequeño',
    entradilla: 'Hay gestos de amor que sostienen una vida sin que casi nadie los vea.',
    ubicacion: 'Basílica de la Natividad · Belén',
    coord: [31.7043, 35.2075],
    // entrega 11 del documento «Tierra Santa · 40 entregas»
    secciones: [
      {
        id: 'intro-belen',
        cita: 'Lc 2,7',
        parrafos: [
          'Preparar una comida. Acompañar a alguien a una consulta. Cambiar unas sábanas. Volver a llamar a quien ayer no tenía ganas de hablar.',
          'Muchas de las cosas que más cuidan a las personas apenas reciben atención. A veces, después de un día lleno de estas tareas, nos preguntamos si hemos hecho algo importante.',
          'Belén nos invita a mirar de nuevo lo pequeño.'
        ]
      },
      {
        id: 'belen-1',
        cita: 'Lc 2,1-20',
        titulo: 'Un niño que necesita cuidados',
        parrafos: [
          'Lucas cuenta que María y José fueron a Belén y que allí nació Jesús. María lo envolvió en pañales y lo acostó en un pesebre. Unos pastores recibieron el anuncio de su nacimiento y acudieron a verlo. Después compartieron lo que habían escuchado y regresaron alabando a Dios (Lc 2,1-20).',
          'La señal que encuentran es un niño. El Evangelio nos sitúa ante una vida que necesita ser acogida y cuidada.'
        ]
      },
      {
        id: 'belen-2',
        cita: 'Lc 2,7',
        titulo: 'Dios se acerca a nuestra fragilidad',
        parrafos: [
          'La fe cristiana reconoce en Jesús al Hijo de Dios hecho hombre. Al contemplar su nacimiento, podemos detenernos ante la profundidad de esa cercanía: Dios entra en nuestra historia compartiendo una vida humana real.',
          'Por eso, los cuidados cotidianos merecen nuestra atención. Dar de comer, abrigar y acompañar son gestos que responden a necesidades verdaderas.',
          'También quien necesita recibirlos conserva toda su dignidad. Depender de otros no disminuye el valor de una persona.',
          'Belén puede enseñarnos a tratar con más delicadeza tanto la fragilidad ajena como la propia.'
        ]
      },
      {
        id: 'belen-3',
        cita: 'Lc 2,12',
        titulo: 'Lo pequeño merece hacerse con amor',
        parrafos: [
          'Quizá tu vida de ahora tiene menos actividad que antes. Tal vez ya no puedes asumir las mismas tareas o desplazarte con facilidad.',
          'Puedes preguntarte qué forma puede tomar hoy tu cariño. Escuchar a alguien, agradecer un cuidado, recordar a una persona en la oración o compartir una experiencia puede ser valioso.',
          'No necesitas comparar tu aportación con la de quien tiene otras fuerzas y posibilidades.',
          'Tampoco es justo pedir a una persona agotada que dé siempre un poco más. El cuidado necesita descanso, apoyo y responsabilidades compartidas.'
        ]
      },
      {
        id: 'belen-4',
        cita: 'Lc 2,16-19',
        titulo: 'Aprender a mirar despacio',
        parrafos: [
          'Los pastores se acercan y encuentran a la familia. María guarda lo sucedido y lo medita en su corazón.',
          'La escena nos invita a prestar atención antes de pasar a otra cosa. A veces vivimos con tanta prisa que dejamos de percibir el bien que recibimos y el que podemos ofrecer.',
          'Una mirada agradecida puede reconocer el esfuerzo de quien prepara nuestra comida, limpia un espacio común o permanece disponible cuando necesitamos compañía.',
          'Decir gracias también es una forma de cuidar.'
        ]
      },
      {
        id: 'vida-belen',
        cita: 'Lc 2,19',
        titulo: 'Llevar Belén a nuestra vida',
        parrafos: [
          'Elige un gesto cotidiano que suelas dar por supuesto. Hoy puedes hacerlo con más atención o agradecer a la persona que lo realiza.',
          'Y si eres tú quien necesita ayuda, procura recibirla sin pedir perdón por existir. También tu vida merece tiempo, ternura y cuidado.'
        ]
      }
    ],
    guardar: 'El amor de cada día tiene valor, aunque casi nadie lo vea.',
    oracion: [
      'Jesús, nacido en Belén,',
      'enséñame a reconocer el valor',
      'de los gestos sencillos.',
      'Dame ternura para cuidar,',
      'gratitud para recibir',
      'y respeto por la fragilidad.',
      'Que nadie a mi lado',
      'se sienta una carga.',
      'Amén.'
    ],
    lectura: { cita: 'Lucas 2,1-20', url: 'https://www.ewtn.com/es/biblia/51-lucas/2' },
    whatsapp: `*Belén* · Un niño envuelto en pañales. Lo pequeño también sostiene la vida.`
  },
  {
    id: 'tiro',
    numero: 12,
    publicar: '2027-01-06',
    activo: true,
    nombre: 'La región de Tiro',
    titulo: 'Cuando parece que tu oración no encuentra respuesta',
    entradilla: 'Puedes llevar a Dios una petición que todavía no sabes cómo sostener.',
    ubicacion: 'Tiro · costa de Fenicia',
    coord: [33.2704, 35.2038],
    // entrega 29 del documento «Tierra Santa · 40 entregas»
    secciones: [
      {
        id: 'intro-tiro',
        cita: 'Mc 7,25',
        parrafos: [
          'Has pedido muchas veces por una persona querida. Conoces de memoria tu propia súplica. Algunos días rezas con confianza; otros te preguntas si alguien escucha. Incluso puede darte vergüenza reconocer el cansancio que sientes al volver a pedir lo mismo.',
          'La región de Tiro nos sitúa ante una madre que presenta a Jesús la necesidad de su hija. Su encuentro nos invita a rezar con sinceridad, también cuando el texto y nuestra experiencia nos dejan preguntas.'
        ]
      },
      {
        id: 'tiro-1',
        cita: 'Mc 7,24-30',
        titulo: 'Una conversación difícil',
        parrafos: [
          'En la región de Tiro, una mujer sirofenicia pide ayuda para su hija. Jesús utiliza una imagen sobre los hijos, el pan y los perritos. Ella responde desde esa misma imagen, y su petición es acogida (Mc 7,24-30).',
          'El diálogo contiene una dureza que conviene reconocer. El relato muestra cómo la acción salvadora de Jesús alcanza a una mujer extranjera. No presenta una fórmula que garantice obtener cualquier resultado si insistimos lo suficiente.'
        ]
      },
      {
        id: 'tiro-2',
        cita: 'Mc 7,26',
        titulo: 'Rezar con lo que realmente hay',
        parrafos: [
          'Podemos sentir confianza, desconcierto y enfado en distintos momentos de una misma espera. La oración permite expresar esas experiencias sin disfrazarlas. Tal vez hoy baste decir: «Señor, sigo preocupado y no sé qué hacer».',
          'Hablar con Dios de ese modo puede ayudarnos a dejar de luchar contra lo que sentimos. También puede abrir una conversación con alguien que sepa escuchar sin responder enseguida con una explicación.',
          'La comunidad puede sostener la oración cuando nos faltan fuerzas. Pedir que alguien rece con nosotros es una manera de dejarnos acompañar, sin tener que aparentar serenidad.'
        ]
      },
      {
        id: 'tiro-3',
        cita: 'Mc 7,27-28',
        titulo: 'Una petición no es una negociación',
        parrafos: [
          'A veces hacemos cálculos: si rezamos más, si cumplimos mejor o si encontramos las palabras adecuadas, quizá suceda lo que deseamos. Esa lógica puede cargarnos de culpa cuando la dificultad permanece.',
          'La relación con Dios se apoya en su amor, no en nuestra capacidad de controlar una respuesta. Podemos pedir con perseverancia y seguir buscando los apoyos que la situación necesita.',
          'Cuando rezamos por alguien enfermo, por ejemplo, podemos acompañar sus cuidados, interesarnos por quien lo atiende y respetar sus decisiones. La petición se convierte así también en una forma concreta de cercanía.'
        ]
      },
      {
        id: 'tiro-4',
        cita: 'Mc 7,29',
        titulo: 'Sostener la esperanza con otros',
        parrafos: [
          'Esperar durante mucho tiempo puede estrechar nuestra vida alrededor de una sola preocupación. Descansar, mantener alguna relación y aceptar ayuda son modos de cuidar las fuerzas que necesitamos para seguir acompañando.',
          'No debemos interpretar cada silencio como abandono ni cada coincidencia como una respuesta inequívoca de Dios. Podemos discernir con humildad y confiarle lo que no comprendemos.',
          'El Evangelio nos invita a acercarnos a Jesús. Ese encuentro puede sostenernos mientras buscamos un camino, incluso cuando no sabemos cómo terminará la situación que nos preocupa.'
        ]
      },
      {
        id: 'vida-tiro',
        cita: 'Mc 7,30',
        titulo: 'Llevar Tiro a nuestra vida',
        parrafos: [
          'Formula tu petición con tus propias palabras. Después escribe una ayuda concreta que puedes ofrecer o pedir hoy. Comparte la preocupación con alguien de confianza si la estás llevando en soledad.'
        ]
      }
    ],
    guardar: 'La oración puede sostener una espera sin exigirnos fingir que resulta fácil.',
    oracion: [
      'Señor Jesús,',
      'te presento a la persona por la que rezo.',
      'Conoces su necesidad y mi cansancio.',
      'Sostén nuestra confianza,',
      'muéstranos los apoyos que necesitamos',
      'y enséñanos a acompañarnos con amor.',
      'Amén.'
    ],
    lectura: { cita: 'Marcos 7,24-30', url: 'https://www.ewtn.com/es/biblia/53-marcos/7' },
    whatsapp: `*La región de Tiro* · Una madre pidió por su hija sin rendirse. Tu oración cansada también llega a Dios.`
  },
  {
    id: 'jordan',
    numero: 13,
    publicar: '2027-01-10',
    activo: true,
    nombre: 'El Jordán',
    titulo: 'Cuando sientes que tienes que ganarte el cariño de Dios',
    entradilla: 'Tu relación con Dios puede comenzar por recibir su amor.',
    ubicacion: 'Qasr al-Yahud · río Jordán, junto a Jericó',
    coord: [31.8383, 35.5414],
    // entrega 12 del documento «Tierra Santa · 40 entregas»
    secciones: [
      {
        id: 'intro-jordan',
        cita: 'Mc 1,11',
        parrafos: [
          'A veces vivimos como si tuviéramos que aprobar un examen continuo. Hacerlo todo bien, no molestar, ser útiles y evitar cualquier error.',
          'Esa exigencia puede entrar también en nuestra manera de rezar. Nos acercamos a Dios presentando nuestros esfuerzos y escondiendo aquello que nos avergüenza.',
          'El bautismo de Jesús en el Jordán nos invita a escuchar antes de hacer cuentas.'
        ]
      },
      {
        id: 'jordan-1',
        cita: 'Mc 1,9-11',
        titulo: 'Una voz que expresa amor',
        parrafos: [
          'Marcos narra que Jesús llegó desde Nazaret y fue bautizado por Juan en el Jordán. Al salir del agua, ve abrirse los cielos y al Espíritu descender sobre él como una paloma. Una voz del cielo lo reconoce como su Hijo amado (Mc 1,9-11).',
          'El pasaje revela la identidad de Jesús y su relación con el Padre. Es desde ese encuentro desde donde contemplamos el comienzo de su misión.'
        ]
      },
      {
        id: 'jordan-2',
        cita: 'Mc 1,11',
        titulo: 'Acoger nuestra condición de hijos',
        parrafos: [
          'La filiación de Jesús es única. La fe cristiana enseña que, unidos a él por el bautismo, recibimos la gracia de ser hijos adoptivos de Dios.',
          'Recordar nuestro bautismo puede ayudarnos a recuperar una relación de confianza. Podemos acercarnos al Padre con nuestra vida real, sin esperar a tener una historia perfecta.',
          'La gracia se recibe. Nuestra respuesta se aprende y madura en el camino, con conversiones, preguntas y nuevos comienzos.',
          'Esto no vuelve indiferentes nuestras acciones. Nos invita a responder al amor recibido con una vida que cuide a los demás.'
        ]
      },
      {
        id: 'jordan-3',
        cita: 'Mc 1,10',
        titulo: 'Cuando el afecto parece depender del rendimiento',
        parrafos: [
          'Muchas personas han aprendido a sentirse valiosas solo cuando cumplen las expectativas de otros.',
          'Quizá esa experiencia haga difícil creer que pueden ser queridas cuando están cansadas, se equivocan o necesitan ayuda.',
          'No basta con decirles que dejen de preocuparse. Necesitan relaciones en las que puedan experimentar respeto, paciencia y un cariño que no las humille.',
          'También la comunidad cristiana está llamada a ofrecer ese trato. Una acogida concreta puede ayudar a comprender algo de lo que anunciamos cuando hablamos del amor de Dios.'
        ]
      },
      {
        id: 'jordan-4',
        cita: 'Mc 1,9',
        titulo: 'Recordar para vivir de otra manera',
        parrafos: [
          'El bautismo nos incorpora a una comunidad y nos llama a una vida nueva. Su recuerdo puede despertar preguntas sencillas: ¿cómo trato a quienes tengo cerca?, ¿a quién estoy dejando fuera?, ¿qué necesito cambiar?',
          'Podemos hacer esas preguntas desde la esperanza. Reconocer una falta no cancela la posibilidad de pedir perdón y reparar.',
          'Al hacer la señal de la cruz, podemos detenernos un instante y recordar a quién pertenece nuestra vida. Ese gesto cotidiano puede convertirse en una oración consciente.'
        ]
      },
      {
        id: 'vida-jordan',
        cita: 'Mc 1,11',
        titulo: 'Llevar el Jordán a nuestra vida',
        parrafos: [
          'Si conoces la fecha de tu bautismo, puedes recordarla con gratitud. Si no la sabes, puedes preguntar cuando tengas ocasión.',
          'Hoy basta también con rezar despacio el padrenuestro. Detente al comenzar y permite que la palabra Padre tenga espacio.',
          'Después, piensa en una manera concreta de tratar a alguien con la dignidad de un hermano.'
        ]
      }
    ],
    guardar: 'Puedes aprender a vivir desde el amor que Dios te ofrece.',
    oracion: [
      'Padre,',
      'ayúdame a recibir tu amor',
      'sin esconder mi fragilidad.',
      'Que recuerde la gracia de mi bautismo',
      'y aprenda a responder con una vida sincera.',
      'Enséñame a mirar a los demás',
      'con respeto y cariño,',
      'como hermanos.',
      'Amén.'
    ],
    lectura: { cita: 'Marcos 1,9-11. Para ampliar: Romanos 8,14-17', url: 'https://www.ewtn.com/es/biblia/53-marcos/1' },
    whatsapp: `*El Jordán* · En el bautismo de Jesús, una voz lo llama Hijo amado. Tú también puedes empezar por recibir el amor de Dios.`
  },
  {
    id: 'cana',
    numero: 14,
    publicar: '2027-01-17',
    activo: true,
    nombre: 'Caná',
    titulo: 'Cuando empieza a faltar la alegría',
    entradilla: 'Hay momentos en los que seguimos cumpliendo con todo, pero por dentro nos sentimos apagados.',
    ubicacion: 'Iglesia de las Bodas · Kafr Kanna, Galilea',
    coord: [32.7466, 35.3389],
    // entrega 8 del documento «Tierra Santa · 40 entregas»
    secciones: [
      {
        id: 'intro-cana',
        cita: 'Jn 2,3',
        parrafos: [
          'Las cosas continúan. Nos levantamos, atendemos nuestras responsabilidades, hablamos con las personas de siempre.',
          'Sin embargo, algo ha cambiado. Nos cuesta ilusionarnos. Lo que antes hacíamos con gusto empieza a pesarnos. A veces ni siquiera sabemos explicar por qué.',
          'El Evangelio de Juan nos lleva a una boda en Caná de Galilea. En medio de la celebración, surge una carencia que amenaza la fiesta: se ha terminado el vino.'
        ]
      },
      {
        id: 'cana-1',
        cita: 'Jn 2,1-11',
        titulo: 'María se da cuenta',
        parrafos: [
          'Jesús, su madre y sus discípulos estaban invitados a la boda. Cuando falta el vino, María se lo comunica a Jesús. Después indica a los servidores que hagan lo que él les diga.',
          'Había allí seis tinajas de piedra destinadas a las purificaciones de los judíos. Jesús pide que las llenen de agua. Más adelante, cuando el encargado del banquete prueba su contenido, el agua se ha convertido en vino.',
          'Juan presenta este acontecimiento como el comienzo de los signos de Jesús, que manifiesta su gloria y despierta la fe de sus discípulos (Jn 2,1-11).'
        ]
      },
      {
        id: 'cana-2',
        cita: 'Jn 2,3',
        titulo: 'Atender a lo que empieza a faltar',
        parrafos: [
          'María percibe una necesidad y la pone ante Jesús.',
          'Su atención puede inspirar nuestra manera de mirar. A veces, detrás de una respuesta seca hay agotamiento. Detrás de una ausencia repetida, una dificultad que desconocemos. Detrás de quien siempre sonríe, puede haber alguien que necesita hablar.',
          'También conviene dirigir esa atención hacia nosotros mismos.',
          '¿Qué está empezando a faltarme? ¿Descanso? ¿Compañía? ¿Tiempo para rezar? ¿Una conversación que llevo aplazando?',
          'Reconocer una necesidad nos permite empezar a cuidarla.'
        ]
      },
      {
        id: 'cana-3',
        cita: 'Jn 2,3-5',
        titulo: 'Puedes contarle a Dios lo que se está agotando',
        parrafos: [
          'Al contemplar Caná, podemos convertir aquella falta de vino en una imagen de nuestras propias carencias.',
          '«Señor, se me está acabando la paciencia». «Me cuesta encontrar alegría». «Estoy perdiendo las ganas de seguir con esta tarea».',
          'Estas palabras también pueden ser oración.',
          'No tenemos que esperar a comprenderlo todo para hablar con Dios. Podemos presentarle lo que sucede y permanecer abiertos a la ayuda que necesitamos recibir.',
          'La fe nos acompaña también en los días en que no sentimos entusiasmo.'
        ]
      },
      {
        id: 'cana-4',
        cita: 'Jn 2,7',
        titulo: 'Llenar las tinajas',
        parrafos: [
          'Los servidores reciben una indicación concreta: llenar de agua las tinajas. Participan en lo que está sucediendo mediante una tarea sencilla.',
          'Esta escena puede ayudarnos a valorar los pequeños pasos que están a nuestro alcance.',
          'Quizá hoy podamos descansar un poco más, llamar a alguien, pedir perdón o expresar con claridad una preocupación. Tal vez necesitemos ayuda para afrontar una situación que nos supera.',
          'Esos gestos no garantizan que todo se resuelva enseguida. Son maneras de cuidar la vida mientras confiamos a Dios lo que no podemos controlar.'
        ]
      },
      {
        id: 'cana-5',
        cita: 'Jn 2,9-10',
        titulo: 'Una alegría que puede volver despacio',
        parrafos: [
          'Hay pérdidas y dificultades que requieren tiempo. Nadie debería sentirse culpable por no recuperar pronto la sonrisa.',
          'La alegría puede reaparecer de forma discreta: en una conversación en la que nos sentimos comprendidos, en una comida compartida, en una tarde que pesa un poco menos.',
          'Podemos agradecer esos momentos sin exigirnos estar bien a todas horas.',
          'Y podemos acompañar a quien está triste con paciencia, sin convertir su recuperación en una tarea que deba cumplir para tranquilizarnos.'
        ]
      },
      {
        id: 'vida-cana',
        cita: 'Jn 2,5',
        titulo: 'Llevar Caná a nuestra vida',
        parrafos: [
          'Hoy puedes preguntarte con sinceridad: «¿Qué está faltando en mi vida y a quién podría pedir ayuda?».',
          'Después, lleva esa necesidad a la oración.',
          'Como María, puedes empezar señalando sencillamente lo que ocurre. Como los servidores, puedes dar el paso concreto que esté en tus manos.'
        ]
      }
    ],
    guardar: 'También puedes acercarte a Dios cuando te faltan las ganas y la alegría.',
    oracion: [
      'Señor Jesús,',
      'tú conoces lo que empieza a agotarse en mí.',
      'Ayúdame a reconocer mis necesidades',
      'y a pedir ayuda con confianza.',
      'Dame paciencia en los días difíciles',
      'y atención para descubrir',
      'los pequeños motivos de alegría.',
      'Que también yo sepa cuidar',
      'de quien está perdiendo la ilusión.',
      'Amén.'
    ],
    lectura: { cita: 'Juan 2,1-11', url: 'https://www.ewtn.com/es/biblia/43-juan/2' },
    whatsapp: `*Caná* · Se acabó el vino y María se dio cuenta. Puedes contarle a Jesús lo que se te está agotando.`
  },
  {
    id: 'betsaida',
    numero: 15,
    publicar: '2027-01-24',
    activo: true,
    nombre: 'Betsaida',
    titulo: 'Cuando necesitas tiempo para empezar a ver con claridad',
    entradilla: 'Reconocer que todavía no lo ves claro puede ser un paso de verdad.',
    ubicacion: 'Orilla norte del mar de Galilea · et-Tell y el-Araj',
    coord: [32.8933, 35.6191],
    // entrega 27 del documento «Tierra Santa · 40 entregas»
    secciones: [
      {
        id: 'intro-betsaida',
        cita: 'Mc 8,23',
        parrafos: [
          'A veces te preguntan si ya has tomado una decisión y solo puedes responder que sigues pensándolo. Has rezado, has conversado y conoces mejor la situación, pero aún quedan dudas. Te gustaría ofrecer una respuesta firme para dejar de sentirte inseguro.',
          'Betsaida nos acerca a un encuentro en el que Jesús pregunta por lo que la persona realmente percibe. La sinceridad de la respuesta puede enseñarnos a respetar los procesos.'
        ]
      },
      {
        id: 'betsaida-1',
        cita: 'Mc 8,22-26',
        titulo: 'Una curación narrada por etapas',
        parrafos: [
          'Marcos cuenta que llevan a Jesús un hombre ciego en Betsaida. Jesús lo toma de la mano y lo conduce fuera de la aldea. Tras un primer gesto, le pregunta si ve algo. El hombre describe una visión todavía confusa. Jesús vuelve a imponerle las manos y entonces ve con claridad (Mc 8,22-26).',
          'El evangelista narra un signo concreto de la acción de Jesús. Podemos meditarlo sin convertir sus etapas en una regla sobre cómo deben producirse todas las curaciones.'
        ]
      },
      {
        id: 'betsaida-2',
        cita: 'Mc 8,24',
        titulo: 'Decir dónde nos encontramos',
        parrafos: [
          'En una conversación importante podemos sentir la presión de aparentar seguridad. Quizá decimos que hemos entendido cuando necesitamos otra explicación. O afirmamos que todo está bien porque tememos preocupar a alguien.',
          'Poner palabras a lo que falta ayuda a recibir un apoyo más adecuado. «Esto lo comprendo, pero esta otra parte todavía me cuesta» ofrece información valiosa a quien nos acompaña.',
          'También en la oración podemos hablar así. Dios no necesita una versión mejorada de nuestra vida. Podemos presentarle la confusión, pedir luz y reconocer aquello que ya empezamos a comprender.'
        ]
      },
      {
        id: 'betsaida-3',
        cita: 'Mc 8,25',
        titulo: 'Dar tiempo sin abandonar el camino',
        parrafos: [
          'Algunas decisiones requieren información, conversación y una espera prudente. Otras se quedan detenidas porque nos asusta cualquier riesgo. Distinguir ambas situaciones suele resultar más fácil con ayuda.',
          'Podemos concretar qué nos falta: escuchar otra opinión, conocer una consecuencia o hablar con la persona implicada. Después conviene fijar un momento para revisar la decisión, evitando dejarla pendiente indefinidamente.',
          'El discernimiento cristiano busca un paso bueno y posible. No siempre alcanza una certeza completa sobre el futuro, pero puede ayudarnos a actuar con responsabilidad y libertad.'
        ]
      },
      {
        id: 'betsaida-4',
        cita: 'Mc 8,23',
        titulo: 'Respetar también el ritmo de otros',
        parrafos: [
          'Quien aprende algo nuevo necesita poder equivocarse y preguntar. Esto vale para la formación en la fe, para una responsabilidad en la parroquia o para una tarea cotidiana que se ha vuelto difícil.',
          'Si acompañamos a alguien, podemos comprobar qué ha comprendido sin examinarlo ni avergonzarlo. Una explicación clara, repetida con paciencia, puede devolver confianza.',
          'La lentitud de un proceso no permite medir el valor de la persona ni la calidad de su fe. Cada historia tiene circunstancias que merecen atención.'
        ]
      },
      {
        id: 'vida-betsaida',
        cita: 'Mc 8,25',
        titulo: 'Llevar Betsaida a nuestra vida',
        parrafos: [
          'Escribe qué ves claro de una situación y qué necesitas comprender mejor. Escoge una pregunta concreta y busca a alguien que pueda ayudarte a trabajarla esta semana.'
        ]
      }
    ],
    guardar: 'La claridad puede crecer cuando nos atrevemos a expresar lo que todavía no comprendemos.',
    oracion: [
      'Jesús,',
      'toma de la mano mi incertidumbre.',
      'Dame sinceridad para preguntar,',
      'paciencia para aprender',
      'y decisión para dar el siguiente paso.',
      'Ayúdame a respetar el ritmo de quienes acompaño.',
      'Amén.'
    ],
    lectura: { cita: 'Marcos 8,22-26', url: 'https://www.ewtn.com/es/biblia/53-marcos/8' },
    whatsapp: `*Betsaida* · Jesús preguntó al ciego: «¿Ves algo?». Puedes decirle con sinceridad lo que todavía no ves claro.`
  },
  {
    id: 'cafarnaun',
    numero: 16,
    publicar: '2027-01-31',
    activo: true,
    nombre: 'Cafarnaún',
    titulo: 'Cuando necesitas que otros te acerquen a Jesús',
    entradilla: 'Hay días en los que la fe también consiste en dejarse ayudar.',
    ubicacion: 'Casa de Pedro · Santuario franciscano de Cafarnaún, Galilea',
    coord: [32.8807, 35.575],
    // entrega 3 del documento «Tierra Santa · 40 entregas»
    secciones: [
      {
        id: 'intro-cafarnaun',
        cita: 'Mc 2,3',
        parrafos: [
          'Estás acostumbrado a ocuparte de los demás. Escuchar, resolver, acompañar, procurar que a nadie le falte nada.',
          'Pero un día te faltan las fuerzas a ti.',
          'Y entonces cuesta decirlo. Nos resulta más fácil ofrecer una mano que reconocer que necesitamos agarrarnos a ella.',
          'En Cafarnaún, el Evangelio nos presenta a un hombre que llegó hasta Jesús sostenido por otros.'
        ]
      },
      {
        id: 'cafarnaun-1',
        cita: 'Mc 2,1-12',
        titulo: 'Cuatro personas y una puerta imposible',
        parrafos: [
          'Marcos cuenta que Jesús estaba en una casa de Cafarnaún. Se había reunido tanta gente que ya no quedaba sitio junto a la puerta.',
          'Entonces llegaron cuatro personas llevando a un hombre paralítico. Como no podían acercarlo a Jesús entre la multitud, abrieron el techo y descolgaron la camilla.',
          'El relato no recoge ninguna palabra del enfermo. Sí destaca algo hermoso: Jesús ve la fe de quienes llegan hasta él (Mc 2,1-12).',
          'Aquel hombre no había hecho el camino solo.'
        ]
      },
      {
        id: 'cafarnaun-2',
        cita: 'Mc 2,3',
        titulo: 'También puedes ser quien necesita ayuda',
        parrafos: [
          'Tal vez nos guste imaginarnos entre quienes llevan la camilla: personas capaces de hacer algo por los demás.',
          'Pero también podemos reconocernos en quien va sobre ella.',
          'Hay momentos en los que necesitamos que alguien nos sostenga. Una enfermedad, una pérdida, el cansancio acumulado o una tristeza que nos cuesta explicar pueden dejarnos sin fuerzas.',
          'Aceptar compañía puede ser una forma humilde y profunda de confiar.',
          'Puedes decir: «Hoy necesito que me escuches». «¿Podrías acompañarme?». «Me cuesta rezar; reza conmigo».',
          'Tu fragilidad también tiene sitio en la comunidad.'
        ]
      },
      {
        id: 'cafarnaun-3',
        cita: 'Mc 2,4',
        titulo: 'Una fe que busca cómo acercarse',
        parrafos: [
          'Aquellas cuatro personas encontraron un obstáculo y buscaron otra manera de llegar.',
          'Su gesto nos invita a mirar cómo acompañamos. A veces, quien está sufriendo necesita algo muy concreto: que lo recojan para salir de casa, que le acerquen la compra, que se sienten a su lado o que sigan llamando cuando su situación se prolonga.',
          'Conviene preguntarle qué necesita y escuchar su respuesta. Cada persona tiene su ritmo, su historia y su manera de recibir ayuda.',
          'El amor se vuelve cercano cuando presta atención.'
        ]
      },
      {
        id: 'cafarnaun-4',
        cita: 'Mc 2,5',
        titulo: 'Jesús mira a la persona entera',
        parrafos: [
          'Antes de decirle que se levante, Jesús se dirige al hombre como a un hijo y le anuncia el perdón de sus pecados. El relato culmina con su curación y con el asombro de quienes lo ven salir.',
          'Esta escena no permite atribuir una enfermedad a una culpa personal ni medir la fe de alguien por su recuperación. Nos invita a contemplar una salvación que alcanza a la persona entera.',
          'Quien sufre es mucho más que su enfermedad. Tiene una historia, deseos, vínculos y una dignidad que permanece, incluso cuando necesita ayuda para casi todo.'
        ]
      },
      {
        id: 'vida-cafarnaun',
        cita: 'Mc 2,12',
        titulo: 'Llevar Cafarnaún a nuestra vida',
        parrafos: [
          'Hoy puedes preguntarte si hay alguien a quien necesitas pedir ayuda.',
          'También puedes pensar en una persona que lleva tiempo encontrando obstáculos para participar en la vida de tu comunidad. Quizá una llamada permita descubrir qué le facilitaría volver a sentirse parte de ella.',
          'A veces, el primer paso hacia el encuentro con Jesús se da sobre los hombros de otros.'
        ]
      }
    ],
    guardar: 'Dejarte cuidar también es una manera de confiar.',
    oracion: [
      'Señor Jesús,',
      'gracias por quienes me sostienen',
      'cuando me faltan las fuerzas.',
      'Ayúdame a pedir ayuda sin vergüenza',
      'y a recibirla con gratitud.',
      'Dame sensibilidad para acompañar',
      'sin imponer mi paso,',
      'y para recordar a quien se ha quedado solo.',
      'Amén.'
    ],
    lectura: { cita: 'Marcos 2,1-12', url: 'https://www.ewtn.com/es/biblia/53-marcos/2' },
    whatsapp: `*Cafarnaún* · Cuatro amigos llevaron al paralítico hasta Jesús. Dejarte cuidar también es una manera de confiar.`
  },
  {
    id: 'gerasenos',
    numero: 17,
    publicar: '2027-02-07',
    activo: true,
    nombre: 'La región de los gerasenos',
    titulo: 'Cuando deseas recuperar tu lugar entre los demás',
    entradilla: 'Tu historia puede contener un comienzo que otros todavía no saben reconocer.',
    ubicacion: 'Kursi (Gergesa) · orilla oriental del mar de Galilea',
    coord: [32.8261, 35.6504],
    // entrega 28 del documento «Tierra Santa · 40 entregas»
    secciones: [
      {
        id: 'intro-gerasenos',
        cita: 'Mc 5,15',
        parrafos: [
          'Después de una etapa difícil, volver a encontrarte con los demás puede dar miedo. Tal vez recuerdan solo tu crisis, un error o el momento en que dejaste de participar. Tú también dudas de cómo presentarte y de si habrá espacio para volver.',
          'El relato situado en la región de los gerasenos nos invita a contemplar a Jesús devolviendo libertad y a pensar cómo nuestras comunidades pueden acompañar un regreso.'
        ]
      },
      {
        id: 'gerasenos-1',
        cita: 'Mc 5,1-20',
        titulo: 'Un hombre vuelve a relacionarse',
        parrafos: [
          'Marcos describe a un hombre que vive apartado, entre sepulcros, atormentado por un espíritu impuro. Después de encontrarse con Jesús, aparece sentado, vestido y en su sano juicio. Quiere acompañarlo, pero Jesús lo envía a los suyos para contar la misericordia recibida (Mc 5,1-20).',
          'El pasaje utiliza el lenguaje de la posesión y la liberación. No corresponde convertirlo en un diagnóstico actual ni identificar las enfermedades mentales con una posesión.'
        ]
      },
      {
        id: 'gerasenos-2',
        cita: 'Mc 5,19',
        titulo: 'Recuperar vínculos requiere cuidado',
        parrafos: [
          'El aislamiento puede tener causas muy distintas. Una enfermedad, una pérdida, un conflicto o una situación de exclusión pueden alejarnos de actividades y relaciones que antes formaban parte de nuestra vida.',
          'Regresar suele requerir algo más que una invitación general. Puede ayudar que alguien nos reciba, explique lo que ha cambiado y pregunte qué necesitamos para participar. Una responsabilidad pequeña, elegida libremente, puede facilitar ese primer paso.',
          'Cuando hay necesidades de salud o de apoyo especializado, la cercanía de la comunidad puede acompañar esos cuidados. La oración y la ayuda profesional tienen funciones diferentes y pueden convivir.'
        ]
      },
      {
        id: 'gerasenos-3',
        cita: 'Mc 5,15',
        titulo: 'Dejar de presentar a alguien por su dificultad',
        parrafos: [
          'Las palabras con las que recibimos a una persona influyen en el lugar que le ofrecemos. Si siempre recordamos su crisis, quizá no dejamos espacio para conocer cómo está hoy.',
          'Podemos interesarnos por sus gustos, proyectos y decisiones. También respetar lo que quiera mantener en privado. Nadie tiene que contar públicamente su sufrimiento para merecer acogida.',
          'Si hubo un daño real, recuperar relaciones puede exigir reparación, acuerdos y tiempo. La acogida puede ser prudente y mantener límites claros. Lo importante es no confundir una situación concreta con una condena definitiva de toda la persona.'
        ]
      },
      {
        id: 'gerasenos-4',
        cita: 'Mc 5,20',
        titulo: 'Una vida que puede aportar',
        parrafos: [
          'En el relato, Jesús confía al hombre una tarea entre los suyos. Esta escena nos permite preguntarnos si vemos únicamente las necesidades de alguien o también lo que puede ofrecer.',
          'Escuchar una opinión, invitar a colaborar y aceptar que una persona tenga iniciativa son maneras de reconocer su lugar. La participación nace de una relación entre iguales en dignidad, aunque cada uno necesite apoyos distintos.',
          'También podemos recibir nosotros esa invitación. Nuestra experiencia difícil no borra todo lo que sabemos ni nuestra capacidad de querer y ser queridos.'
        ]
      },
      {
        id: 'vida-gerasenos',
        cita: 'Mc 5,19',
        titulo: 'Llevar esta región a nuestra vida',
        parrafos: [
          'Piensa en alguien que haya dejado de participar en tu comunidad. Acércate sin exigir explicaciones. Pregunta si desea retomar algún contacto y qué facilitaría ese paso.'
        ]
      }
    ],
    guardar: 'Acoger también significa dejar espacio para la vida que está empezando de nuevo.',
    oracion: [
      'Jesús misericordioso,',
      'acompaña a quienes viven aislados.',
      'Enséñanos a acoger sin etiquetas,',
      'a respetar cada historia',
      'y a reconocer los dones de todos.',
      'Danos comunidades donde sea posible volver.',
      'Amén.'
    ],
    lectura: { cita: 'Marcos 5,1-20', url: 'https://www.ewtn.com/es/biblia/53-marcos/5' },
    whatsapp: `*La región de los gerasenos* · Jesús devolvió al hombre a los suyos. Nuestras comunidades pueden ser un lugar donde sea posible volver.`
  },
  {
    id: 'desierto',
    numero: 18,
    publicar: '2027-02-14',
    activo: true,
    nombre: 'El desierto de Judea',
    titulo: 'Cuando una salida fácil te aleja de lo que de verdad importa',
    entradilla: 'Antes de decidir con prisa, puedes detenerte a escuchar.',
    ubicacion: 'Desierto de Judea · monte de la Cuarentena, junto a Jericó',
    coord: [31.8714, 35.4339],
    // entrega 16 del documento «Tierra Santa · 40 entregas»
    secciones: [
      {
        id: 'intro-desierto',
        cita: 'Mt 4,1',
        parrafos: [
          'Hay momentos en los que estamos cansados de esperar. Queremos resolver una tensión, evitar una conversación o recuperar cuanto antes la sensación de control. Entonces una salida rápida parece especialmente atractiva, aunque sepamos que dejará una herida.',
          'Puede ser una mentira pequeña, una promesa que no pensamos cumplir o una decisión tomada solo para quedar bien. El desierto nos invita a reconocer esas voces y a distinguir hacia dónde nos llevan.'
        ]
      },
      {
        id: 'desierto-1',
        cita: 'Mt 4,1-11',
        titulo: 'Jesús afronta la tentación',
        parrafos: [
          'El desierto de Judea nos ayuda a evocar el relato de las tentaciones. Mateo dice que Jesús fue llevado por el Espíritu al desierto, pero no precisa el punto geográfico. Allí, después de ayunar, afronta propuestas relacionadas con el alimento, la prueba espectacular y el poder. Jesús responde desde la Escritura y permanece fiel al Padre (Mt 4,1-11).',
          'Podemos contemplar su fidelidad y pedir aprender de ella en nuestras propias decisiones.'
        ]
      },
      {
        id: 'desierto-2',
        cita: 'Mt 4,2',
        titulo: 'Tener una necesidad no es una culpa',
        parrafos: [
          'El hambre, el cansancio, el deseo de afecto o la necesidad de seguridad forman parte de nuestra vida. No tenemos que negarlos para acercarnos a Dios. Precisamente porque son importantes, merecen una respuesta que cuide de nosotros y de los demás.',
          'Cuando estamos agotados resulta más difícil valorar las consecuencias. Descansar, comer con calma, pedir compañía o aplazar una discusión puede ayudarnos a decidir mejor. La vida espiritual también necesita atención a nuestra realidad concreta.',
          'No todas las decisiones admiten espera, pero muchas mejoran cuando dejamos de tomarlas en medio de la agitación.'
        ]
      },
      {
        id: 'desierto-3',
        cita: 'Mt 4,8-9',
        titulo: 'Examinar la promesa del atajo',
        parrafos: [
          'Hay propuestas que parecen decirnos: «Con esto no volverás a tener miedo» o «Si consigues que te admiren, todo irá bien». Conviene preguntar qué esconden y qué precio nos piden pagar.',
          '¿Esta decisión exige mentir? ¿Me lleva a tratar a alguien como un instrumento? ¿Necesito ocultarla porque perjudica a otra persona? ¿Estoy confundiendo tener razón con tener derecho a herir?',
          'Estas preguntas no resuelven todo, pero pueden devolvernos libertad. También ayuda conversar con alguien prudente que no se limite a decirnos lo que deseamos escuchar.'
        ]
      },
      {
        id: 'desierto-4',
        cita: 'Mt 4,4',
        titulo: 'La Palabra acompaña el discernimiento',
        parrafos: [
          'Leer el Evangelio con regularidad va formando nuestra mirada. Nos recuerda cómo trata Jesús a las personas y qué lugar concede a la verdad, la misericordia y el servicio.',
          'No se trata de abrir la Biblia al azar para obtener una orden inmediata. Podemos leer un pasaje en su contexto, rezarlo y contrastar nuestra decisión con el amor a Dios y al prójimo. La comunidad y el acompañamiento espiritual pueden ayudarnos cuando no vemos claro.',
          'Si ya nos hemos equivocado, todavía podemos reconocerlo, reparar lo posible y volver a empezar. La fidelidad también crece mediante esos regresos humildes.'
        ]
      },
      {
        id: 'vida-desierto',
        cita: 'Mt 4,10',
        titulo: 'Llevar el desierto a nuestra vida',
        parrafos: [
          'Antes de una decisión pendiente, escribe qué buscas y qué consecuencias podría tener. Dedica unos minutos al Evangelio y pide consejo si lo necesitas. Elige un paso que puedas sostener con verdad.'
        ]
      }
    ],
    guardar: 'Una pausa sincera puede devolver libertad a una decisión.',
    oracion: [
      'Jesús,',
      'acompaña mis decisiones.',
      'Ayúdame a reconocer mis necesidades,',
      'a escuchar tu Palabra',
      'y a elegir sin engañarme.',
      'Cuando tropiece, dame humildad para volver.',
      'Amén.'
    ],
    lectura: { cita: 'Mateo 4,1-11', url: 'https://www.ewtn.com/es/biblia/52-mateo/4' },
    whatsapp: `*El desierto de Judea* · Jesús no tomó atajos. Antes de decidir con prisa, puedes detenerte a escuchar.`
  }
];
