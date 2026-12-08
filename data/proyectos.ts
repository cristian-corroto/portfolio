export type Proyecto = {
  slug: string;
  titulo: string;
  tipo: string;
  fecha: string;
  resumen: string;
  imagen?: string;
  // «cartel»: la imagen es una pieza de presentación y ocupa todo el panel.
  // «captura»: la imagen es la web en pantalla y se enmarca dentro del panel.
  encuadre?: "cartel" | "captura";
  pieImagen?: string;
  // Vídeo vertical de presentación (opcional), con su imagen de portada.
  video?: { src: string; poster: string; pie?: string };
  // Diagrama de cómo funciona por dentro (opcional), a ancho completo.
  diagrama?: { src: string; alt: string; pie?: string };
  // Más capturas (opcional): las de escritorio en rejilla y las de móvil en fila.
  galeria?: { src: string; alt: string; pie?: string; movil?: boolean }[];
  icono?: string;
  estado: string;
  estadoCorto: string;
  // «servicio»: funciona o está publicada. «obras»: en desarrollo.
  marca: "servicio" | "obras";
  objetivo: string;
  como: string[];
  estadoDetalle: string[];
  tecnologias: string[];
  ia: string;
  // La frase que dice qué hizo Cristian; se resalta en la tarjeta y en la ficha.
  yo: string;
  enlaces: { texto: string; href: string }[];
};

export const proyectos: Proyecto[] = [
  {
    slug: "jothanph-fotografia",
    titulo: "JothanPh Fotografía",
    tipo: "Web completa",
    fecha: "2026",
    resumen:
      "Web real de un fotógrafo de Madrid, ya en su dominio y con clientes de verdad: área de clientes, sesiones privadas, venta de fotos y panel de administración.",
    imagen: "/proyectos/jothanph-portada.webp",
    encuadre: "captura",
    pieImagen: "Página de inicio en jothanfotografia.es.",
    galeria: [
      { src: "/proyectos/jothanph-portfolio.webp", alt: "Página de portfolio con las categorías Retrato y Deportiva", pie: "Portfolio por categorías, con una galería para cada tipo de sesión." },
      { src: "/proyectos/jothanph-sesiones.webp", alt: "Página de sesiones con la agenda", pie: "Sesiones: agenda por año y mes para que cada cliente encuentre su galería." },
      { src: "/proyectos/jothanph-tarifas.webp", alt: "Página de tarifas con tres opciones de precio", pie: "Tarifas claras: por foto, por volumen o el pack del día completo." },
      { src: "/proyectos/jothanph-movil-inicio.webp", alt: "Inicio en el móvil", movil: true },
      { src: "/proyectos/jothanph-movil-portfolio.webp", alt: "Portfolio en el móvil", movil: true },
      { src: "/proyectos/jothanph-movil-sesiones.webp", alt: "Sesiones en el móvil", movil: true },
    ],
    estado: "Publicada · dominio propio · clientes reales",
    estadoCorto: "Clientes reales",
    marca: "servicio",
    objetivo:
      "Construir la web de un fotógrafo deportivo de Madrid y ponerla en marcha para que la use de verdad con sus clientes.",
    como: [
      "Hecha con Next.js (React) y TypeScript, con SQLite (Drizzle) para los datos y NextAuth para el inicio de sesión.",
      "Incluye portfolio de fotos, agenda de sesiones con pedidos de fotos, área de clientes con login, sesiones privadas visibles solo para el cliente con permiso, reseñas, avisos al móvil y un panel de administración con cobros y estadísticas.",
      "Las fotos se publican con marca de agua; el cliente recibe los originales al comprarlas.",
      "Publicada en un servidor VPS propio (Linux) con Docker y HTTPS, copias de seguridad diarias cifradas y un vigilante externo que avisa si la web deja de responder.",
      "Más de 580 tests unitarios y 87 pruebas de extremo a extremo en varios navegadores y tamaños de pantalla, y una prueba de carga en el servidor con 100 clientes simultáneos, sin errores.",
    ],
    estadoDetalle: [
      "Lanzada en su dominio, jothanfotografia.es, y funcionando con clientes y sesiones de fotos reales.",
      "El código es privado; la presentación del proyecto está en GitHub.",
    ],
    tecnologias: ["Next.js", "React", "TypeScript", "Tailwind", "SQLite", "Drizzle", "NextAuth", "Docker", "Linux (VPS)"],
    ia: "Apoyo intensivo de IA en el código y en la puesta en marcha del servidor.",
    yo: "Yo defino con el fotógrafo lo que necesita la web, pruebo cada funcionalidad y reviso el resultado antes de publicarlo.",
    enlaces: [
      { texto: "Ver la web", href: "https://www.jothanfotografia.es/" },
      { texto: "Ver en GitHub", href: "https://github.com/cristian-corroto/jothanph-fotografia" },
    ],
  },
  {
    slug: "saferouteai",
    titulo: "SafeRouteAI",
    tipo: "App Android + API",
    fecha: "Proyecto final de DAM · jun. 2026",
    resumen:
      "App Android que muestra en un mapa de Madrid el nivel de riesgo de una zona según la hora y el día.",
    imagen: "/proyectos/saferoute-portada.webp",
    encuadre: "cartel",
    pieImagen: "Portada de presentación del proyecto.",
    icono: "/proyectos/saferoute-icono.webp",
    estado: "Funcional · APK descargable",
    estadoCorto: "Funcional",
    marca: "servicio",
    objetivo:
      "Mostrar en un mapa de Madrid el nivel de riesgo de una zona (verde, amarillo o rojo) según la hora y el día, con un consejo claro para el usuario.",
    como: [
      "La app está hecha en Kotlin, con Google Maps, GPS y un buscador de direcciones. Un deslizador permite cambiar la hora.",
      "Consulta por HTTP (Retrofit) a un backend en Python con FastAPI, que devuelve el nivel de riesgo, un porcentaje y un consejo.",
      "El backend aplica un modelo Random Forest (scikit-learn) entrenado con 10.000 registros simulados que generé con un script a partir de 6 zonas.",
      "El servidor de demostración está en un plan gratuito, así que la primera consulta puede tardar.",
    ],
    estadoDetalle: [
      "Funciona: la app se instala desde el APK y consulta al servidor.",
      "Datos simulados, no datos delictivos reales: es un proyecto de aprendizaje y no sirve para decisiones de seguridad.",
      "Cubre 6 zonas de referencia; cualquier punto se asigna a la más cercana.",
    ],
    tecnologias: ["Kotlin", "Android", "Google Maps SDK", "Retrofit", "Python", "FastAPI", "scikit-learn"],
    ia: "Apoyo intensivo de IA en casi todas sus partes, sobre todo en el backend en Python, que no estudié en el ciclo.",
    yo: "Yo decidí qué tenía que hacer la app, probé cada funcionalidad y la llevé hasta un APK que se instala.",
    enlaces: [
      { texto: "Web y descarga del APK", href: "https://saferoute.cristiancorroto.com/" },
      { texto: "Código de la app", href: "https://github.com/cristian-corroto/saferoute-ai-android" },
      { texto: "Código del backend", href: "https://github.com/cristian-corroto/saferoute-ai-backend" },
    ],
  },
  {
    slug: "tu-cuidadora-canina",
    titulo: "Tu Cuidadora Canina",
    tipo: "Web para un negocio real",
    fecha: "nov. 2026",
    resumen:
      "Web de una cuidadora de perros en Madrid, cercana e ilustrada, con animaciones al hacer scroll medidas una a una y contacto directo por WhatsApp.",
    imagen: "/proyectos/cuidadora-portada.webp",
    encuadre: "captura",
    pieImagen: "Portada: el título entra letra a letra y el perro se mueve con parallax.",
    galeria: [
      { src: "/proyectos/cuidadora-scroll.webp", alt: "Animación bajando por la web", pie: "Bajando por la web: cifras que cuentan, secciones que se deslizan unas sobre otras y una galería que avanza con el scroll." },
      { src: "/proyectos/cuidadora-sobre-mi.webp", alt: "Sección Sobre nosotros con el arco y las cifras", pie: "El perro con gafas entra con zoom dentro del arco y las cifras suben hasta su valor." },
      { src: "/proyectos/cuidadora-servicios.webp", alt: "Servicios con fotos reales de los perros", pie: "Servicios con fotos reales de los perros que cuida, sacadas de su Instagram." },
      { src: "/proyectos/cuidadora-contacto.webp", alt: "Formulario que prepara el mensaje de WhatsApp", pie: "El formulario prepara el mensaje y abre WhatsApp: sin servidor ni datos guardados." },
      { src: "/proyectos/cuidadora-movil-inicio.webp", alt: "Inicio en el móvil", movil: true },
      { src: "/proyectos/cuidadora-movil-servicios.webp", alt: "Servicios en el móvil", movil: true },
      { src: "/proyectos/cuidadora-movil-contacto.webp", alt: "Contacto en el móvil", movil: true },
    ],
    estado: "Publicada · clienta real",
    estadoCorto: "Clienta real",
    marca: "servicio",
    objetivo:
      "Rehacer la web de un negocio de paseos, guardería de día y alojamiento de perros para que transmita cariño y confianza desde el primer segundo y convierta las visitas en mensajes de WhatsApp.",
    como: [
      "Rehice la primera versión de la web con una estética ilustrada y cercana, y cuidé cada animación al detalle: duración, curva y distancia.",
      "Apariciones de 1 s con la misma curva, una sección que se queda fija y se encoge mientras la siguiente pasa por encima, una galería que avanza en horizontal y un pie de página que entra con efecto muelle, calculado a partir de un resorte amortiguado.",
      "Contadores que suben hasta su cifra al aparecer en pantalla, con el formato español de miles.",
      "El formulario compone el mensaje y abre WhatsApp con todo escrito: sin servidor, sin base de datos y sin guardar datos personales.",
      "HTML, CSS y JavaScript sin compilar, con Lenis para el scroll suave y fuentes alojadas en la propia web. En el móvil cada sección se reordena y las fotos se reencuadran para que no se tape ninguna cara.",
    ],
    estadoDetalle: [
      "Publicada para la clienta en Cloudflare Pages, con una dirección a nombre del negocio.",
      "Aprobada por la clienta y abierta a buscadores.",
    ],
    tecnologias: ["HTML", "CSS", "JavaScript", "Lenis", "IntersectionObserver", "Cloudflare Pages"],
    ia: "Apoyo intensivo de IA en el código y en el ajuste de las animaciones.",
    yo: "Yo elegí la estética y exigí que cada animación quedara perfecta. Seleccioné las fotos reales de la clienta, revisé cada sección en ordenador y en móvil y pedí ajustes hasta que ningún encuadre tapaba a un perro.",
    enlaces: [
      { texto: "Ver la web", href: "https://tucuidadoracanina.pages.dev/" },
      { texto: "Ver el código", href: "https://github.com/cristian-corroto/tucuidadoracanina" },
    ],
  },
  {
    slug: "redline-26",
    titulo: "REDLINE/26",
    tipo: "Web animada",
    fecha: "2026",
    resumen:
      "Web del Mundial de MotoGP 2026 con datos oficiales en tiempo real: se actualiza sola tras cada carrera, con animaciones al hacer scroll y efectos 3D.",
    imagen: "/proyectos/redline-portada.webp",
    encuadre: "captura",
    pieImagen: "Página de inicio.",
    video: {
      src: "/proyectos/redline-short.mp4",
      poster: "/proyectos/redline-short-poster.webp",
      pie: "REDLINE/26 en 27 segundos: datos oficiales, titulares que se escriben solos y la copia de seguridad que evita que la web se quede en blanco. Montaje programado con Remotion, móvil en 3D con Blender y voz generada con IA.",
    },
    diagrama: {
      src: "/proyectos/redline-arquitectura.webp",
      alt: "Arquitectura de REDLINE/26: una tarea programada en GitHub Actions lee la API pública de resultados, motogp.mjs calcula la temporada y la publica como archivo en GitHub Pages, con una réplica en Cloudflare; la web la pide a /api/season y live.js genera los datos y titulares de las 5 páginas; si la API cae, usa una copia de respaldo.",
      pie: "Cómo se mantiene sola: GitHub Actions calcula la temporada, la publica junto a la web y la web la lee de ahí. Si algo falla, tira de una copia de respaldo.",
    },
    estado: "Publicada · datos oficiales en tiempo real",
    estadoCorto: "Datos en tiempo real",
    marca: "servicio",
    objetivo:
      "Hacer una web del Mundial de MotoGP 2026 que se vea como una retransmisión y que se mantenga al día sola: calendario, resultados y clasificación de MotoGP, Moto2 y Moto3.",
    como: [
      "Datos oficiales en tiempo real: un proceso programado en GitHub Actions consulta la API de resultados de MotoGP cada 30 minutos en fin de semana de carrera, publica los datos junto a la web y esta se actualiza sola, sin tocar el código.",
      "Ese proceso calcula ganadores, poles, la clasificación de las tres categorías, el mundial de constructores y la hora de la próxima carrera (local y en España); la web lee ese resultado al instante, sin depender de que la API responda en ese momento.",
      "Si la API no responde, la web muestra la última copia guardada; nunca se queda en blanco. También contempla carreras canceladas, banderas rojas con nueva salida y el final de temporada.",
      "Los titulares y las frases de la portada se escriben solos a partir de los datos: quién lidera, por cuántos puntos y quién ya es campeón.",
      "Web en HTML, CSS y JavaScript, sin compilar, con cinco páginas. Animaciones con GSAP y ScrollTrigger, desplazamiento suave con Lenis y efectos 3D con Three.js (WebGL).",
      "La página de circuitos dibuja la ruta del Mundial en un mapa SVG hecho a mano, con una ampliación de Europa.",
    ],
    estadoDetalle: [
      "Publicada en GitHub Pages, con las cinco páginas funcionando en ordenador y en móvil.",
      "Réplica completa en Cloudflare Pages (con Functions y KV), que se actualiza a la vez: si un proveedor falla o lo bloquean, basta con cambiar el DNS para seguir en línea.",
      "Datos oficiales en tiempo real: resultados, clasificaciones y próxima carrera se actualizan solos durante toda la temporada.",
      "Sin logos, fotos ni marcas oficiales: el trazado de la portada es una ilustración.",
    ],
    tecnologias: ["HTML", "CSS", "JavaScript", "GitHub Actions", "GitHub Pages", "Cloudflare Pages Functions", "Cloudflare KV", "API REST", "GSAP", "ScrollTrigger", "Lenis", "Three.js", "SVG"],
    ia: "Apoyo intensivo de IA en el código, en las animaciones y en la integración con la API de datos.",
    yo: "Yo planteé la idea: que la web se sintiera como una retransmisión de televisión. Elegí el estilo y las animaciones, revisé cada pantalla y pedí cambios hasta que la portada estuvo a la altura. Cuando actualizar los datos a mano tras cada GP se volvió un problema, propuse que la web se actualizara sola y comprobé que los datos coincidieran con los oficiales.",
    enlaces: [
      { texto: "Ver la web", href: "https://redline.cristiancorroto.com/" },
      { texto: "Ver el código", href: "https://github.com/cristian-corroto/redline-26" },
    ],
  },
  {
    slug: "web-saferouteai",
    titulo: "Web de SafeRouteAI",
    tipo: "Web de presentación",
    fecha: "2026",
    resumen: "Página de presentación de la app, con animaciones y descarga del APK.",
    imagen: "/proyectos/saferoute-web.webp",
    encuadre: "captura",
    icono: "/proyectos/saferoute-icono.webp",
    estado: "Publicada",
    estadoCorto: "Publicada",
    marca: "servicio",
    objetivo:
      "Presentar SafeRouteAI de forma clara y permitir descargar el APK sin pasar por una tienda de aplicaciones.",
    como: [
      "Página de una sola pantalla en HTML, CSS y JavaScript, con secciones que explican cómo funciona la app y qué significan sus tres niveles de alerta.",
      "Animaciones al hacer scroll y un mockup del móvil con la interfaz de la app.",
      "Publicada en GitHub Pages, en un plan gratuito, y se vuelve a publicar sola con cada cambio.",
    ],
    estadoDetalle: ["Publicada y accesible desde cualquier dispositivo."],
    tecnologias: ["HTML", "CSS", "JavaScript", "GitHub Pages", "GitHub Actions"],
    ia: "Hecha con apoyo de IA.",
    yo: "Yo decidí qué contar y revisé que cada dato fuera cierto: sin «tiempo real» ni cifras infladas.",
    enlaces: [{ texto: "Ver la web", href: "https://saferoute.cristiancorroto.com/" }],
  },
  {
    slug: "tigeros",
    titulo: "TigerOS",
    tipo: "App para Windows · con web propia",
    fecha: "2026",
    resumen:
      "Aplicación terminada y a la venta para optimizar Windows 10 y 11 al jugar: 169 ajustes en tres niveles, cada cambio apuntado, comprobado y reversible.",
    imagen: "/proyectos/tigeros-portada.webp",
    encuadre: "captura",
    pieImagen: "Página Optimizar con el nivel Extremo: cada ajuste dice qué toca y qué se pierde.",
    video: {
      src: "/proyectos/tigeros-short-v3.mp4",
      poster: "/proyectos/tigeros-short-v3-poster.webp",
      pie: "TigerOS en 45 segundos: niveles, qué toca y qué pierdes, modo juego e historial. Montaje programado con Remotion, monitor en 3D y voz generada con IA.",
    },
    galeria: [
      { src: "/proyectos/tigeros-web.webp", alt: "Portada de la web de TigerOS", pie: "La web de TigerOS, en su propio dominio: qué hace la app, sus pantallas reales y cómo pedir la clave." },
      { src: "/proyectos/tigeros-web-aljugar.webp", alt: "Sección Al jugar de la web", pie: "Al llegar a esta sección se «abre un juego» y se encienden las nueve acciones reales del modo Al jugar." },
      { src: "/proyectos/tigeros-web-movil.webp", alt: "La web de TigerOS en el móvil", movil: true },
    ],
    estado: "Terminada · a la venta con licencia",
    estadoCorto: "A la venta",
    marca: "servicio",
    objetivo:
      "Bajar procesos y carga de CPU en Windows para rendir más en juegos, sabiendo en todo momento qué se ha cambiado y pudiendo deshacerlo.",
    como: [
      "Aplicación de escritorio en C# con .NET y WPF, distribuida como un único ejecutable portable.",
      "Tres niveles: Básico, Avanzado y Extremo (pensado para jugar). Antes de aplicar, cada ajuste explica qué toca, qué se pierde y si pide reinicio.",
      "Antes de cambiar nada guarda el estado anterior, comprueba cada cambio y lo apunta en un historial desde el que se deshace; lo que no tiene vuelta atrás lo avisa antes de aplicar.",
      "Modo «Al jugar»: detecta el juego al abrirlo, aparta lo que corre de fondo y, al cerrarlo, lo devuelve todo a su estado. Nunca toca el anticheat (Vanguard, EAC, VAC).",
      "Mide el rendimiento antes y después en el propio PC con PresentMon, y tiene más de 1.300 pruebas automáticas.",
      "La web de presentación está hecha en HTML, CSS y JavaScript sin frameworks, con scroll suave (Lenis), animaciones que aparecen al llegar a cada sección y capturas reales de la app montadas en 3D. Sin cookies ni analítica, probada en PC, Android y iPhone y publicada en GitHub Pages, que la actualiza sola con cada cambio.",
    ],
    estadoDetalle: [
      "Terminada, en funcionamiento y a la venta: se distribuye con licencia, pidiendo la clave desde su web. Recibe actualizaciones.",
      "Probada en mi PC y en los de varios usuarios: más FPS y menos input lag. Cada PC mide sus propias cifras con PresentMon.",
      "Web propia en su dominio, con las pantallas reales de la app, el catálogo de ajustes y el soporte.",
    ],
    tecnologias: ["C#", ".NET", "WPF", "Windows", "HTML", "CSS", "JavaScript", "Lenis", "GitHub Pages"],
    ia: "Apoyo intensivo de IA en el código y en la investigación de cada ajuste de Windows.",
    yo: "Yo decidí qué tenía que hacer y cómo controlar cada cambio, probé cada nivel en mi PC y pedí cambios hasta que nunca quedara duda de qué había tocado la app.",
    enlaces: [
      { texto: "Ver el proyecto", href: "https://tigeros.cristiancorroto.com/" },
      { texto: "Ver en GitHub", href: "https://github.com/cristian-corroto/tigeros" },
    ],
  },
];
