// ─────────────────────────────────────────────────────────────
//  CONTENIDO DEL CALENDARIO — edita solo este archivo.
//
//  Cada día admite:
//    titulo      texto corto (obligatorio)
//    mensaje     texto largo; los saltos de línea se respetan
//    foto        ruta a una imagen, p. ej. "fotos/04.jpg" (opcional)
//    enlace      URL de una canción, vídeo, reserva… (opcional)
//    textoEnlace texto del botón del enlace (opcional)
//    enlace2, textoEnlace2   un segundo botón, debajo del primero (opcional)
//    icono       un emoji que se ve dentro de la puerta ya abierta
// ─────────────────────────────────────────────────────────────

const PLAYLIST = "https://open.spotify.com/playlist/3vyDoy0ZyU8HDcmiZoSKSf";

window.CALENDARIO = {
  para: "Alba",
  de: "Alejandro",
  anio: 2026,
  bienvenida: "24 puertas para mi bollito de limón. Una cada día de diciembre, y nada de abrir las de mañana.",

  dias: {
    1: {
      icono: "🍋",
      titulo: "Hola, papita de limón",
      mensaje: "Bienvenida a tu calendario.\n\nComo este diciembre no puedo estar ahí todos los días, he escondido un trocito de mí detrás de cada puerta.\n\nY para empezar, algo que te he hecho: tu propia librería. Tus estanterías, lo que vas leyendo, tus notas y tus estadísticas, todo en un sitio.\n\nUna puerta al día. Sin trampas. Te estoy vigilando 👀",
      enlace: "https://libreria-alba.web.app/",
      textoEnlace: "Abrir tu librería 📚",
    },
    2: {
      icono: "📝",
      titulo: "Deberes para esta noche",
      mensaje: "Esta noche, antes de quedarnos dormidos en llamada, toca contestar esto. Los dos, y sin saltarse ninguna:\n\n1. ¿Qué superpoder inútil te gustaría tener?\n2. Si tu día de hoy fuera un musical, ¿cómo se llamaría la canción?\n3. ¿Qué pensaste de mí la primera vez que hablamos? La verdad.\n4. Si solo pudieras comer una cosa el resto de tu vida, ¿cuál sería?\n5. ¿Qué es lo primero que haremos la próxima vez que nos veamos?\n\nSe evalúa la sinceridad, no la ortografía.",
    },
    3: {
      icono: "🎬",
      titulo: "Vale por elegir la peli",
      mensaje: "Canjeable cualquier noche de peli en llamada.\n\nEliges tú. Sin vetos, sin «esa ya la he visto» y sin mirar el móvil a mitad.\n\nSi te quedas dormida antes del final, no cuenta y me debes otra.",
    },
    4: {
      icono: "📸",
      titulo: "La primera vez que fui a verte",
      mensaje: "Madrid → Valencia, por primera vez.\n\nDe ese viaje me acuerdo de poco. De ti, de todo.",
      foto: "fotos/04.jpg",
    },
    5: {
      icono: "✊",
      titulo: "Vale por una victoria",
      mensaje: "Válido para nuestro piedra, papel o tijera semanal de «quién quiere más al otro».\n\nPresenta este vale y ganas esa ronda sin jugar.\n\nQue conste que no cambia nada: te sigo queriendo más yo.",
    },
    6: {
      icono: "🎁",
      titulo: "Vale por un día sorpresa",
      mensaje: "La próxima vez que nos veamos, un día entero organizado por mí de principio a fin.\n\nTú no tienes que decidir nada: solo dejarte llevar.\n\nY no preguntes, que no pienso soltar ni una pista. (Bueno, quizá una.)",
    },
    7: {
      icono: "🎶",
      titulo: "Morat, versión nosotros",
      mensaje: "Hay una canción de Morat que no puedo escuchar sin acordarme de ti.\n\nBúscala en la playlist. Si aciertas cuál es, te debo algo.",
      enlace: PLAYLIST,
      textoEnlace: "Ir a la playlist",
    },
    8: {
      icono: "🍋",
      titulo: "Por qué «limón»",
      mensaje: "Hay gente que tiene motes normales.\n\nNosotros no.\n\nY no lo cambiaría por nada, bollito de limón.",
    },
    9: {
      icono: "🤳",
      titulo: "Evidencia número 1",
      mensaje: "Prueba de que hasta por videollamada somos ridículos juntos.",
      foto: "fotos/09.jpg",
    },
    10: {
      icono: "🎭",
      titulo: "Si lo nuestro fuera un musical",
      mensaje: "Acto I: «Un amigo nos presenta» (spoiler: el amigo no llega al acto II)\nActo II: «1 de enero», número musical con fuegos artificiales\nActo III: «Kilómetros», balada triste con final feliz\nActo IV: «Papita de limón», el número cómico\n\nEntradas agotadas. Solo hay una butaca y es tuya.",
    },
    11: {
      icono: "✉️",
      titulo: "Vale por una carta de verdad",
      mensaje: "Escrita a mano y entregada en mano la próxima vez que nos veamos.\n\nPorque los mensajes están muy bien, pero hay cosas que merecen papel.",
    },
    12: {
      icono: "🗺️",
      titulo: "Sobre la distancia",
      mensaje: "Los kilómetros son un rollo, no te voy a mentir.\n\nPero cada vez que cuelgo y sigo sonriendo como un tonto, pienso que lo que tenemos merece cada uno de ellos.",
    },
    13: {
      icono: "📸",
      titulo: "Mi foto favorita de ti",
      mensaje: "No hace falta que digas nada. Solo mírala y entiende por qué estoy así.",
      foto: "fotos/13.jpg",
    },
    14: {
      icono: "🏳️",
      titulo: "Vale por un «tienes razón»",
      mensaje: "Válido para una discusión a tu elección.\n\nPresenta este vale y yo diré «tienes razón» sin rechistar, aunque no la tengas.\n\nUso único. Úsalo con cabeza.",
    },
    15: {
      icono: "🍰",
      titulo: "Vale por algo dulce a domicilio",
      mensaje: "Elige día y yo te mando un postre a casa sin moverme de la mía.\n\nSugerencia de la casa: tarta de limón. Por motivos evidentes.",
    },
    16: {
      icono: "🙏",
      titulo: "Un agradecimiento inesperado",
      mensaje: "Gracias a cierto examigo que nos presentó.\n\nNo sé qué fue de él, pero lo mejor que hizo en su vida fue cruzarnos.",
    },
    17: {
      icono: "🎂",
      titulo: "Feliz cumpleaños, Alba",
      mensaje: "Hoy tocaban flores, y como no te las puedo dar en mano, te he hecho un ramo letra a letra.\n\nÁbrelo y toca las flores.\n\nY el vale sigue en pie: la próxima vez que nos veamos te espero con unas de verdad. Tú eliges cuáles. Yo hago como que sé de flores.\n\nHay un segundo regalo: sushiDuo, para contar quién come más piezas cuando vayamos de sushi. Solo cabemos dos: tú y yo.",
      enlace: "https://alejandropd05.github.io/ramo-alba/",
      textoEnlace: "Abrir tu ramo 💐",
      enlace2: "https://sushiduo-d13cd.web.app/",
      textoEnlace2: "Abrir sushiDuo 🍣",
    },
    18: {
      icono: "📅",
      titulo: "Vale por un día a tu manera",
      mensaje: "La próxima vez que estemos juntos, un día entero en el que decides tú todo.\n\nPlanes, comidas, librerías, flores, musicales… Yo solo voy detrás encantado.",
    },
    19: {
      icono: "📸",
      titulo: "Una de las buenas",
      mensaje: "Uno de esos días en los que los kilómetros desaparecieron.",
      foto: "fotos/19.jpg",
    },
    20: {
      icono: "💛",
      titulo: "Me gusta todo de ti",
      mensaje: "Intenté hacer una lista y es imposible.\n\nMe gusta todo. Lo bonito, lo raro, lo que solo veo yo y lo que aún no conozco pero seguro que también me va a gustar.",
    },
    21: {
      icono: "📖",
      titulo: "Vale por un libro dedicado",
      mensaje: "Elegido por mí, pensando en ti, con una dedicatoria en la primera página.\n\nPara que cuando lo abras dentro de muchos años te acuerdes de este diciembre.",
    },
    22: {
      icono: "📸",
      titulo: "Nosotros",
      mensaje: "Mi foto favorita de los dos.",
      foto: "fotos/22.jpg",
    },
    23: {
      icono: "🕯️",
      titulo: "Penúltima puerta",
      mensaje: "Mañana se acaba el calendario.\n\nPero lo nuestro no tiene puertas contadas.",
    },
    24: {
      icono: "❤️",
      titulo: "Feliz Nochebuena, Alba",
      mensaje: "Has llegado al final, papita de limón.\n\nDentro de ocho días se cumple otro 1 de enero, el día en que empezamos. Y no se me ocurre mejor forma de empezar un año que contigo, aunque sea a kilómetros.\n\nGracias por elegirme cada día, por las llamadas eternas, por aguantar mis tonterías y por hacer que la distancia valga la pena.\n\nTe quiero muchísimo.\n\nAlejandro",
    },
  },
};
