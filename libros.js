// Para agregar un libro: copia un bloque {...}, cambia los datos y sube su carpeta a /libros/
// Cada libro necesita una carpeta con sus páginas como imágenes: libros/mi-libro/paginas/001.jpg, 002.jpg, ...
// La primera página (001.jpg) es la portada.
// Opcionales por libro:
//   proporcion: ancho/alto de la página (por defecto 612/792)    grosor: ancho del lomo relativo al ancho de la página (por defecto .16)
//   fondoVideo: video que se ve de fondo al entrar al libro      hojaBlanca: color de la hoja vacía si el número de páginas es par
//   intro: { frase, simbolo } para la animación de apertura del lector
const LIBROS = [
  {
    id: "butkus-y-ceniza",
    titulo: "Butkus y Ceniza",
    autor: "Jhonathan E.",
    genero: "Cuento",
    anio: 2026,
    carpeta: "libros/butkus-y-ceniza",
    paginas: 40,
    portada: "libros/butkus-y-ceniza/paginas/001.jpg",
    contraportada: "libros/butkus-y-ceniza/contraportada.jpg",
    lomo: "libros/butkus-y-ceniza/lomo.jpg",
    proporcion: 600 / 825,
    grosor: 0.1256,
    fondoVideo: "libros/butkus-y-ceniza/fondo.mp4",
    hojaBlanca: "#fbeedb",
    intro: { frase: "Una historia sobre quienes pelean contigo… y te cuidan hasta el final", simbolo: "🐾" },
    sinopsis: "Todas las mañanas, a las siete en punto, un gato se sube a la barda y un perro lo espera ladrando como si le fuera la vida en ello. Se odiaron durante años. Pero los años no pasan en balde. Y el día que Butkus ya no pudo levantarse, su peor enemigo fue quien más lo extrañó."
  },
  {
    id: "el-guardian",
    titulo: "El guardián que se ganó mi corazón",
    autor: "Jhonathan E.",
    genero: "Novela romántica",
    anio: 2026,
    carpeta: "libros/el-guardian",
    paginas: 31,
    portada: "libros/el-guardian/paginas/001.jpg",
    contraportada: "libros/el-guardian/contraportada.jpg",
    lomo: "libros/el-guardian/lomo.jpg",
    sinopsis: "James no tiene estudios, ni dinero, ni apellido. Solo tiene las manos de quien aprendió a defenderse solo y una promesa que le hizo a su madre antes de que muriera. Una noche de lluvia salva a Valentina, una joven de familia acomodada y sola entre muros altos, y ella publica un anuncio buscando guardaespaldas. Entre el rechazo de una madre que mide a las personas por lo que tienen y un antiguo socio dispuesto a todo, los dos tendrán que decidir si se atreven a quererse en voz alta."
  }
  // , { id: "otro-libro", titulo: "…", autor: "…", genero: "Cuento", anio: 2026,
  //     carpeta: "libros/otro-libro", paginas: 20, portada: "libros/otro-libro/paginas/001.jpg", sinopsis: "…" }
];
