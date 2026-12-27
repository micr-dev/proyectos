import type { RepoDescription } from "../repo-description-types";

export const softwareBatchC = {
  "colab-share": {
    paragraphs: [
      "colab-share proporciona a una persona de confianza una sesión SSH con la CLI de Colab ya autenticada, para que pueda ejecutar scripts en Google Colab y recoger los resultados.",
      "Un pequeño contenedor Linux ofrece la sesión, mientras un intermediario separado en el equipo anfitrión gestiona la renovación de credenciales. El anfitrión puede fijar una caducidad, pausar las solicitudes de tokens y gestionar las claves SSH de cada acceso.",
      "Los invitados reciben tokens de acceso de Google utilizables y pueden gastar unidades de cómputo o acceder a servicios de la red del anfitrión. El proyecto recomienda usar una cuenta dedicada y explica estos límites en su documentación.",
    ],
    languages: ["Go", "Python", "Shell", "Makefile", "Dockerfile"],
  },
  "clept": {
    paragraphs: [
      "clept es una aplicación de historial del portapapeles para Windows, macOS y Linux que se abre cerca del lugar donde escribes.",
      "Permite buscar y fijar texto, contenido con formato, imágenes y archivos, o seleccionar varios elementos para pegarlos en orden. Los límites de retención y el modo solo en memoria permiten controlar qué se conserva.",
      "El historial se cifra en disco con una clave guardada en el almacén de credenciales del sistema. La aplicación omite las copias que los gestores de contraseñas marcan como privadas y no hace conexiones de red.",
    ],
    languages: ["Rust", "TypeScript", "JavaScript", "CSS", "Python", "Shell", "PowerShell", "NSIS", "MDX"],
  },
  "ekorre": {
    paragraphs: [
      "ekorre dirige el tráfico del equipo a través de proxies que ya tiene el usuario, sin vender un servicio de proxy.",
      "Un túnel TUN local envía el tráfico de las aplicaciones por un proxy HTTP, HTTPS, SOCKS4a o SOCKS5. Un cortafuegos bloquea el tráfico directo si se pierde la conexión, dentro de los límites de cada plataforma documentados por el proyecto.",
      "La aplicación de escritorio y la CLI permiten importar proxies, comprobar sus salidas y elegir países. Una extensión de navegador también puede usar un país distinto al del resto del equipo.",
    ],
    languages: ["Rust", "TypeScript", "JavaScript", "CSS", "HTML", "Shell", "PowerShell", "NSIS", "MDX"],
  },
  "iphone-look": {
    paragraphs: [
      "iPhone Look procesa renders de Blender para darles un aspecto parecido al de las fotos de un iPhone. Se puede usar como complemento de Blender, herramienta de línea de comandos o biblioteca de Python.",
      "El procesamiento ajusta exposición, tonos, nitidez y ruido con parámetros calibrados a partir de fotos reales de un iPhone 15 Pro Max. Siempre parte del render original, por lo que se pueden cambiar los ajustes sin volver a procesar el resultado anterior.",
      "El proyecto implementa una aproximación propia, no el procesamiento cerrado de Apple. La documentación explica las mediciones, las diferencias conocidas y los ajustes de render recomendados.",
    ],
    languages: ["Python", "Swift"],
  },
  "turing-eyes": {
    paragraphs: [
      "Turing Eyes es una extensión de navegador que estima si las publicaciones y el texto seleccionado muestran señales de escritura con IA.",
      "El usuario elige qué sitios compatibles analizar y puede consultar las puntuaciones de humano, asistido e IA. El proyecto advierte de que las puntuaciones describen el texto, no a su autor, y no deben usarse como única prueba contra una persona.",
      "Un modelo descargado se ejecuta localmente en el navegador mediante WebGPU, por lo que el texto analizado y los resultados permanecen en el dispositivo. Está disponible para Chrome y Firefox.",
    ],
    languages: ["TypeScript", "JavaScript", "Python", "CSS", "HTML"],
  },
  "minecut-resolve": {
    paragraphs: [
      "minecut para DaVinci Resolve encuentra roturas y colocaciones de bloques en grabaciones de Minecraft y convierte los momentos elegidos en una nueva línea de tiempo.",
      "Un modelo de visión local analiza la zona alrededor de la mira. El usuario puede revisar las detecciones, filtrar tipos de bloques y ajustar la duración de los clips antes de crear una línea de tiempo con los archivos originales y el audio vinculado.",
      "El proyecto funciona con Resolve Free y Studio, y puede exportar una línea de tiempo OTIO cuando no se dispone de integración directa. El análisis funciona sin conexión y no modifica la línea de tiempo original.",
    ],
    languages: ["Python", "Rust", "JavaScript", "CSS", "HTML", "Lua", "Swift", "C#", "Shell", "Batchfile"],
  },
  "sheepit-cli": {
    paragraphs: [
      "sheepit-cli es un cliente de terminal no oficial para la granja de renderizado SheepIt de Blender, que reúne la obtención de puntos y la gestión de proyectos en una herramienta.",
      "Ejecuta el cliente oficial en segundo plano para ganar puntos y permite enviar proyectos de Blender, seguir su progreso y descargar los fotogramas terminados. Un modo nocturno puede cerrar aplicaciones elegidas antes de renderizar y volver a abrirlas después.",
      "La CLI es compatible con macOS, Windows y Linux. Usa galleton para renovar la sesión web de las operaciones de proyectos, mientras que el cliente oficial renderiza para otros usuarios.",
    ],
    languages: ["TypeScript", "JavaScript", "CSS", "MDX"],
  },
  "geekhack-cli": {
    paragraphs: [
      "geekhack-cli es un cliente de terminal no oficial y de solo lectura para el foro de teclados mecánicos Geekhack.",
      "Permite buscar publicaciones por términos, autor, sección o fecha, listar secciones y leer hilos completos de varias páginas. La salida conserva enlaces, citas y adjuntos, y ofrece JSON para scripts y agentes.",
      "La CLI de Python usa el buscador del propio foro. Cuando Geekhack presenta su desafío para invitados, una persona debe responderlo; la herramienta no lo resuelve automáticamente.",
    ],
    languages: ["Python"],
  },
  quotanerf: {
    paragraphs: [
      "quotanerf sigue cuánto trabajo permite hacer un uno por ciento de la cuota de un plan de programación con IA a lo largo del tiempo, con informes de Codex, Claude Code y Antigravity.",
      "Sus gráficos públicos permiten comparar lecturas a lo largo del tiempo y ver si la misma cantidad de tokens consume más cuota del plan. Cualquiera puede consultar los datos sin instalar el recolector.",
      "Una CLI de participación voluntaria recoge lecturas de cuota y datos de uso, y firma cada informe en el dispositivo. Los prompts, el código, los nombres de archivos, las credenciales y las claves privadas no salen del equipo.",
    ],
    languages: ["TypeScript", "Go", "JavaScript", "CSS", "Python", "HTML"],
  },
  reacted: {
    paragraphs: [
      "Reacted es una web bilingüe que estudia cómo reaccionó la gente en X al uso de IA en videojuegos, mediante recopilaciones separadas de publicaciones públicas.",
      "Cada estudio agrupa los posts por postura y argumento, con filtros y resúmenes visuales que permiten explorar las respuestas en lugar de depender de una sola cifra.",
      "La web explica cómo se recopilaron y etiquetaron los posts, las decisiones de privacidad y los límites de los datos. Los conjuntos de datos y sus anotaciones también están disponibles para su consulta.",
    ],
    languages: ["JavaScript", "CSS", "HTML"],
  },
  "enquadre": {
    paragraphs: [
      "enquadre es una herramienta de capturas para Windows, macOS y Linux que funciona sin conexión y se centra en capturar la pantalla sin exigir una cuenta en la nube ni una suite de grabación.",
      "Permite seleccionar una ventana, un panel o una región, ajustar sus límites y copiar, guardar o anotar la captura. El editor incluye flechas, texto, ocultación de datos y pasos numerados, y el OCR sin conexión copia texto de la imagen.",
      "La bandeja nativa funciona por separado del editor GPUI en Rust, que puede cerrarse y liberar la captura cuando ya no hace falta. La copia y el guardado rápidos pueden terminar la captura al soltar el ratón.",
    ],
    languages: ["Rust", "C", "TypeScript", "JavaScript", "CSS", "HTML", "Swift", "Python", "Shell", "PowerShell", "NSIS", "MDX"],
  },
  "openvector": {
    paragraphs: [
      "openvector convierte imágenes ráster como PNG y JPEG en vectores editables, con un trazado que se ejecuta en el dispositivo sin subir las imágenes a un servidor.",
      "El editor ofrece trazado automático, paletas manuales, edición de segmentos y eliminación de fondos. Permite exportar SVG, PDF, EPS, AI, DXF y EMF, además de imágenes ráster, y admite conversiones por lotes.",
      "Un mismo motor en Rust alimenta la aplicación de escritorio, el editor web, la CLI y la biblioteca de Node.js. La versión web compila el editor GPUI a WebAssembly, mientras las demás interfaces acercan el motor a usuarios de escritorio y scripts.",
    ],
    languages: ["Rust", "C", "TypeScript", "JavaScript", "CSS", "HTML", "Python", "Shell", "PowerShell", "NSIS"],
  },
  "cllm": {
    paragraphs: [
      "cllm ejecuta modelos de pesos abiertos en GPU de Colab o Kaggle mediante una pasarela local con API compatibles con OpenAI y Anthropic para herramientas de programación y otros clientes.",
      "La pasarela ofrece una única dirección mientras los trabajos de GPU arrancan, se detienen o rotan. Su CLI permite elegir modelos, consultar el estado, preparar una sesión y liberar las GPU cuando ya no se necesitan.",
      "El proyecto nació como una bifurcación de kllm y añade un proveedor de Colab junto al de Kaggle. Un proceso en TypeScript se ejecuta desde un pequeño punto de entrada en un notebook de Python, con adaptadores opcionales para motores de modelos.",
    ],
    languages: ["Python", "JavaScript", "HTML", "CSS", "Jinja", "Shell", "PowerShell", "Batchfile"],
  },
  "ableton-cli": {
    paragraphs: [
      "ableton-cli controla una sesión abierta de Ableton Live desde el terminal y se conecta directamente a un Live Remote Script sin necesitar un servidor MCP, un cliente de IA ni una cuenta.",
      "Permite consultar sesiones, crear pistas y clips, editar notas MIDI y controlar la reproducción. Los comandos devuelven JSON para scripts, y las herramientas opcionales pueden analizar audio o previsualizar ediciones MIDI sin conexión.",
      "La CLI en Python es una bifurcación de Ableton MCP. Se comunica con el Remote Script mediante una conexión TCP local; el puerto del script no tiene autenticación y está pensado para permanecer en loopback.",
    ],
    languages: ["Python"],
  },
  "elevenlabs-cli": {
    paragraphs: [
      "ElevenLabs CLI lleva las herramientas de audio de la aplicación web de ElevenLabs al terminal mediante una sesión importada del navegador.",
      "Permite explorar voces, generar voz y diálogos, crear efectos de sonido y descargar audio sin una clave de API de desarrollador.",
      "La CLI en Go usa Galleton para gestionar la sesión, transmite audio a un archivo o a la salida estándar y devuelve JSON por defecto para scripts y agentes.",
    ],
    languages: ["Go", "TypeScript", "JavaScript", "MDX", "CSS", "Makefile"],
  },
  "calendar-peek-extension": {
    paragraphs: [
      "Calendar Peek es una extensión para Chromium que consulta la disponibilidad del calendario de un compañero desde las tarjetas de perfil de Google Workspace o la aplicación web de Slack.",
      "Consultar calendarios normalmente implica copiar un correo y buscarlo manualmente, así que la extensión deja el flujo útil a un clic y respeta los permisos de uso compartido de Google y los datos visibles del perfil de Slack.",
      "Utiliza scripts de contenido de Manifest V3, la búsqueda nativa de personas de Google, un popup de disponibilidad de Slack conectado a la API de Calendar en modo lectura, estado local de corta duración y OAuth opcional para las consultas desde Slack.",
    ],
    languages: ["JavaScript", "CSS", "HTML"],
  },
  "xianyu-cli": {
    paragraphs: [
      "xianyu-cli es un cliente de terminal no oficial para Xianyu, también conocido como Goofish, que permite consultar el mercado de segunda mano desde scripts o desde la consola.",
      "Permite buscar en el catálogo con filtros, consultar el precio, los detalles y el vendedor de un anuncio, y ver el perfil, los anuncios y los favoritos de la propia cuenta. La salida JSON permite usar los resultados con otras herramientas.",
      "La CLI en Go integra su motor de sesión en las versiones publicadas y se distribuye para Windows, macOS y Linux. Lleva las consultas al terminal sin tener que abrir la aplicación del móvil para cada búsqueda.",
    ],
    languages: ["Go", "Makefile"],
  },
  "vinted-cli": {
    paragraphs: [
      "vinted-cli es un cliente de terminal no oficial para buscar en Vinted, seguir la actividad del mercado y escribir a vendedores desde la propia cuenta.",
      "Las búsquedas usan filtros del catálogo y los seguimientos pueden detectar cambios en búsquedas, artículos y usuarios. La salida de la CLI permite trabajar con scripts en lugar de comprobar cada resultado a mano en el navegador.",
      "La CLI en Go importa las cookies del navegador en vez de pedir una contraseña y se distribuye como un único ejecutable. También ofrece un inicio de sesión asistido por navegador con Chrome o Chromium.",
    ],
    languages: ["Go"],
  },
  "reddit-cli": {
    paragraphs: [
      "reddit-cli es una herramienta de terminal de solo lectura para investigar Reddit sin publicar, votar ni modificar una cuenta.",
      "Permite buscar en varias comunidades, consultar usuarios y leer hilos de comentarios, incluidas las respuestas ocultas tras «cargar más». El archivo Arctic Shift ofrece otra fuente para buscar por fecha, autor o texto de comentario.",
      "La CLI en Rust guarda los datos consultados en SQLite para buscarlos sin conexión y devuelve JSON estructurado para scripts y agentes. El acceso directo a Reddit usa credenciales de aplicación; las consultas al archivo no las necesitan.",
    ],
    languages: ["Rust", "JavaScript", "Nix", "Shell", "Makefile"],
  },
  cloudssh: {
    paragraphs: [
      "cloudssh permite usar máquinas virtuales desechables de Codex Cloud como espacios de trabajo SSH mediante un proveedor de Sandbox SDK o una ubicación de Raft.",
      "Una herramienta puede crear un espacio, conectarse, ejecutar trabajo y destruirlo al terminar, sin tratar un entorno existente como desechable. También admite la reconexión a un espacio de trabajo.",
      "El proveedor en TypeScript utiliza el auxiliar workssh y admite una señal opcional para mantener activa una sesión reanudable. No compra créditos ni modifica entornos existentes.",
    ],
    languages: ["TypeScript", "Python", "JavaScript"],
  },
  tabmap: {
    paragraphs: [
      "Tabmap es una extensión para Chromium que usa Codex o un modelo compatible con OpenAI para proponer grupos de pestañas relacionadas en la ventana actual.",
      "Permite revisar los grupos propuestos, cambiarles el nombre, fusionarlos y mover pestañas antes de aplicar el resultado. Las pestañas fijadas o ya agrupadas se mantienen en su sitio y las nuevas se pueden clasificar sin repetir las anteriores.",
      "La extensión Manifest V3 presenta el flujo en un panel lateral. Puede usar un conector local de Codex opcional o conectarse directamente a una API compatible con OpenAI.",
    ],
    languages: ["TypeScript", "CSS", "HTML"],
  },
  logos: {
    paragraphs: [
      "Logo Archive es una colección navegable de unas 7.300 marcas y símbolos históricos digitalizados de dos series de libros de referencia publicados en 1973.",
      "La web permite explorar las marcas en un lienzo infinito con efecto ojo de pez o buscar en los créditos por empresa, actividad, diseñador, país y año. Los créditos proceden de fuentes digitalizadas y pueden contener errores.",
      "Una interfaz estática con Canvas y WebGL muestra el archivo, y una skill para agentes lo consulta como referencia de diseño. La colección es una referencia no comercial de historia del diseño, sin respaldo de los titulares de las marcas.",
    ],
    languages: ["Python", "HTML", "JavaScript"],
  },
  lsops: {
    paragraphs: [
      "lsops es una CLI escrita en Go para catalogar las herramientas de línea de comandos disponibles para agentes de programación. Cada entrada documenta qué hace un comando y puede incluir por qué y cuándo conviene usarlo.",
      "Los agentes no siempre conocen las utilidades instaladas en el entorno y repetir esa lista en cada prompt deja el contexto desactualizado. lsops separa el registro de la comprobación de disponibilidad, sin ejecutar comandos al listar o detectar herramientas.",
      "El catálogo se guarda en JSON y se añade al contexto mediante hooks para Claude Code, Codex, Gemini, Cursor, Copilot, OpenCode y OMP. Los catálogos de proyecto solo se cargan tras registrarlos explícitamente.",
    ],
    languages: ["Go", "Shell", "PowerShell", "Python"],
  },
  squircle: {
    paragraphs: [
      "Squircle es una aplicación Next.js que te permite soltar imágenes o GIFs, ajustar el radio de las esquinas, las sombras, los contornos y exportar archivos con esquinas transparentes sin enviar nada a un servidor.",
      "Las herramientas de esquina en línea o bien rompen la calidad o te obligan a volver a otro editor, por lo que esta versión mantiene cada vista previa y máscara dentro del navegador mientras te permite ajustar los detalles de la presentación final antes de exportar.",
      "La aplicación funciona enteramente en local con Tailwind, un efecto de nieve de píxeles en Three.js y empaquetado por lotes con JSZip para que las exportaciones salgan al instante y nunca tengas que subir los originales.",
    ],
    languages: ["TypeScript", "CSS", "JavaScript"],
  },
  syntaxis: {
    paragraphs: [
      "Syntaxis es un backend cerrado para un constructor de currículums con IA que importa perfiles de GitHub y LinkedIn, genera currículums en LaTeX mediante IA y los compila a PDF.",
      "La mayoría de herramientas de currículum te encierran en plantillas rígidas y no ofrecen importación de datos, por lo que el backend importa perfiles reales y alimenta datos estructurados en la generación de LaTeX con IA usando múltiples plantillas por industria.",
      "Construido sobre Hono con Drizzle ORM en PostgreSQL, enruta la generación de IA a través de DeepSeek con OpenAI como respaldo, compila LaTeX en el servidor, gestiona créditos y suscripciones mediante Polar y Stripe, y soporta 10 idiomas con prompts localizados.",
    ],
    languages: ["TypeScript", "TeX", "Dockerfile"],
  },
  "supabase-keepalive": {
    paragraphs: [
      "Supabase-keepalive es un script de Python que llama repetidamente a un RPC ligero en tu base de datos Supabase para evitar que el nivel gratuito se pause.",
      "Supabase pausa los proyectos gratuitos después de una semana de inactividad y los comandos de ping regulares no cuentan como trabajo real, por lo que este script ejecuta una función real en lugar de depender del tráfico inactivo.",
      "Llama a la función `ping` a través de REST mediante `requests`, por lo que cada ejecución realiza un trabajo de base de datos que reinicia el temporizador de inactividad.",
    ],
    languages: ["Python"],
  },
  "suno-api-cli": {
    paragraphs: [
      "suno-api-cli es un cliente no oficial de línea de comandos, escrito en Node.js, para generar y gestionar música mediante un backend local de Suno API.",
      "Permite configurar la sesión del navegador, consultar créditos, generar pistas y listar o descargar canciones; sus comandos devuelven JSON para scripts y agentes.",
      "El CLI ejecuta el backend en local y guarda las credenciales de sesión en el equipo. La resolución opcional de CAPTCHA con 2Captcha y la generación de canciones pueden consumir saldo y créditos de Suno.",
    ],
    languages: ["TypeScript", "Python", "JavaScript", "CSS"],
  },
  "t3-chat-zipper": {
    paragraphs: [
      "t3-chat-zipper es un userscript que añade tres botones de exportación ZIP en t3.chat y automáticamente agrupa las vallas de código en archivos descargables.",
      "Guardar fragmentos de conversaciones de T3 normalmente requiere copiar los mensajes uno por uno porque la API de chat no tiene un flujo de exportación por lotes.",
      "El script observa las copias del portapapeles, el último mensaje o un lapso de mensajes recientes, infiere nombres de archivo de las vallas y canaliza todo a través de un escritor ZIP que coincide con el estilo de T3.",
    ],
    languages: ["JavaScript"],
  },
  traccia: {
    paragraphs: [
      "Traccia convierte archivos personales en un grafo de habilidades autoexplicativo que rastrea de dónde viene una habilidad, qué tan profunda es, qué tan actual está y qué tan central es dentro del archivo general.",
      "La mayoría de herramientas de archivo almacenan bien el material pero no pueden contar la historia de las habilidades, mientras que las herramientas de perfil lo aplanan todo en un pitch, aplanan la incertidumbre y descartan el rastro de evidencia necesario para verificar las afirmaciones.",
      "La CLI en Python ingiere fuentes variadas a través de adaptadores específicos para Google Takeout, Twitter, Reddit y exportaciones de Meta, con normalización local de PDF y DOCX mediante marker y docling y backends OCR opcionales.",
    ],
    languages: ["Python", "JavaScript"],
  },
  tailstick: {
    paragraphs: [
      "Tailstick se ofrece como una CLI y una GUI de alta en Tailscale lanzadas desde USB que permiten dar de alta máquinas de campo, emitir cesiones limitadas y controlar la limpieza sin montar un backend.",
      "El alta en campo no debería depender de scripts ad hoc que dispersan secretos y estado, y esta herramienta mantiene el flujo del operador simple mientras vincula todas las cesiones a la misma interfaz de comandos.",
      "Los binarios leen una configuración JSON, admiten modos de sesión, temporizados y permanentes, y dejan desplegado un agente programado que limpia las cesiones cuando lo indican el USB o el temporizador.",
    ],
    languages: ["Go", "HTML", "PowerShell", "Shell"],
  },
  tuneport: {
    paragraphs: [
      "Tuneport es una extensión de navegador que detecta la pista de YouTube o SoundCloud que estás viendo, la compara con Spotify, la añade a una lista de reproducción y descarga copias de alta calidad en paralelo.",
      "Spotify prohíbe añadir archivos locales mediante programación, por lo que la sincronización de los flujos de descubrimiento requería unir los metadatos coincidentes con las descargas locales y las adiciones a las listas de reproducción.",
      "La extensión coincide de forma difusa con los títulos, descarga fuentes sin pérdidas a través de Lucida y yt-dlp, y opcionalmente entrega archivos a un puente Spicetify para que los archivos locales puedan aterrizar en listas de reproducción sin manipulación manual.",
    ],
    languages: ["TypeScript", "JavaScript", "HTML", "CSS"],
  },
  tupac: {
    paragraphs: [
      "Tupac es un bot de Discord que crea estructuras de proyectos completas, incluyendo canales, roles, plantillas e hilos de tareas, para cada nuevo equipo de producción.",
      "Gestionar docenas de categorías, roles con acrónimos y flujos de trabajo de aprobación en un gremio ocupado ralentiza a los equipos creativos si todo es manual.",
      "El bot ejecuta comandos de asistente, sincroniza plantillas, asigna automáticamente roles de proyecto y conecta hilos de preguntas para que los proyectos se mantengan organizados sin copiar y pegar repetitivamente.",
    ],
    languages: ["Python", "Dockerfile"],
  },
  tuireel: {
    paragraphs: [
      "Tuireel es una prueba de concepto para grabar sesiones de terminal con scripts como vídeo.",
      "Describe interacciones en un archivo de configuración, captura fotogramas e intenta generar demostraciones MP4, WebM o GIF con superposiciones opcionales.",
      "El repositorio indica actualmente que la prueba de concepto no funciona.",
    ],
    languages: ["TypeScript", "JavaScript"],
  },
  UndyingTerminal: {
    paragraphs: [
      "UndyingTerminal es un shell remoto seguro reconectable para Windows que mantiene las sesiones activas a través de desconexiones y túneles.",
      "Las sesiones SSH, los cambios de VPN o el cierre de la tapa matan inmediatamente el estado del shell, por lo que recuperar ese contexto hace perder tiempo cada vez que la red falla.",
      "El servidor se mantiene activo localmente, el cliente se reconecta con la salida reproducida, y los ayudantes de jump-host y túnel mantienen el estado de la sesión intacto sin perder los búferes.",
    ],
    languages: ["C++", "TypeScript", "CSS", "CMake"],
  },
  "upstash-keepalive": {
    paragraphs: [
      "Upstash-keepalive es un script de Python que realiza operaciones SET más EXPIRE para que tu base de datos Upstash Redis vea actividad real en lugar de PINGs inactivos.",
      "Upstash archiva las instancias de Redis de nivel gratuito después de 14 días sin escrituras, y un PING por sí solo no cuenta como actividad.",
      "El script escribe una clave `upstash-keepalive` con un TTL de 30 días en un horario o a través de GitHub Actions para que el servicio nunca piense que la base de datos está inactiva.",
    ],
    languages: ["Python"],
  },
  veskforge: {
    paragraphs: [
      "Veskforge es un gestor de compilación de escritorio no oficial para Vesktop que administra la compilación de plugins personalizados de Vencord, la validación de builds de escritorio y la configuración de Vesktop sin parchear los archivos instalados.",
      "Los plugins personalizados de Vencord son exclusivamente de tiempo de compilación y Vesktop carga un bundle preconstruido, por lo que el flujo estable requiere construir un dist personalizado y apuntar Vesktop a él en lugar de editar el fuente manualmente en cada actualización.",
      "La app Tauri gestiona un checkout de Vencord, instala plugins habilitados desde archivos locales, carpetas o fuentes Git en src/userplugins, valida los artefactos necesarios antes de aplicar y escribe el ajuste vencordDir de Vesktop preservando el resto del estado.",
    ],
    languages: ["Rust", "TypeScript", "CSS", "HTML"],
  },
  vapora: {
    paragraphs: [
      "Vapora permite explorar redes públicas de amigos de Steam desde una aplicación de escritorio, el navegador local o la CLI.",
      "Permite analizar cuentas, consultar comunidades y nodos, comparar clasificaciones y revisar historiales por fecha.",
      "Las tres interfaces comparten el escáner y los resultados guardados, con exportación a JSON, CSV para Gephi y bóvedas de Obsidian.",
    ],
    languages: ["Python"],
  },
  veyoff: {
    paragraphs: [
      "Veyoff es un proxy man-in-the-middle de RFB que se sitúa entre el proxy de Veyon y UltraVNC, ofreciendo reenvío transparente en modo normal y enmarcando u ocultando cuando es necesario.",
      "Hay momentos en los que necesitas congelar la vista, ocultar ventanas sensibles o mostrar contornos de presencia sin que el profesor note nada inusual.",
      "El proxy reescribe las actualizaciones del búfer de cuadros, fuerza las codificaciones Raw, aplica contornos de color y restaura los puertos respaldados por el registro para que el profesor solo vea tráfico RFB válido.",
    ],
    languages: ["C++", "Python", "CMake"],
  },
  vss: {
    paragraphs: [
      "VSS es un mod de cliente/servidor Fabric que transmite datos de chunks LOD desde el servidor a clientes compatibles con Voxy, permitiendo a los jugadores ver terreno lejano en servidores multijugador sin explorar localmente.",
      "Las soluciones existentes de LOD en el servidor quedan rezagadas respecto a la última versión de Minecraft, carecen de transmisión en vivo mientras los jugadores se mueven, o no soportan generación de chunks bajo demanda para terreno no generado.",
      "El mod usa un protocolo de handshake con límites de ancho de banda por jugador, escaneo espiral de columnas, lecturas asíncronas de disco, generación opcional de chunks y difusión de actualizaciones de columnas sucias para mantener los datos LOD actualizados.",
    ],
    languages: ["Java", "Shell"],
  },
  galleton: {
    paragraphs: [
      "Galleton es un daemon de renovación de sesiones que permite a aplicaciones escritas en distintos lenguajes realizar solicitudes autenticadas mediante un único servicio local.",
      "En lugar de integrar la lógica de renovación de cada proveedor en todas las aplicaciones, Galleton centraliza adaptadores compatibles con OAuth y HTTP y conserva las credenciales rotadas entre reinicios.",
      "Un daemon en Go ofrece una API HTTP/JSON autenticada y SDKs para TypeScript, Python, Go y Rust, con almacenamiento cifrado AES-GCM, checkpoints de rotación y solicitudes gestionadas.",
    ],
    languages: ["Go", "Python", "Rust", "TypeScript", "JavaScript", "Shell", "PowerShell", "Makefile"],
  },
  "waa-desktop-24": {
    paragraphs: [
      "WAA Desktop-24 es una suite compacta y sin navegador de 24 tareas de escritorio de dificultad normal para evaluar agentes de uso informático dentro de Windows Agent Arena.",
      "Ejecutar el benchmark completo de upstream es costoso e incluye tareas de navegador, mientras que los subconjuntos ad hoc son difíciles de reproducir o comparar, así que este paquete fija una selección de escritorio documentada.",
      "El kit de herramientas en Python fija cada tarea a un commit de upstream, instala el manifiesto en un checkout existente de WAA, valida archivos y checksums, lanza ejecuciones desde Linux/WSL o PowerShell y resume puntuaciones y costes.",
    ],
    languages: ["Python", "Shell", "PowerShell", "Makefile"],
  },
  waterWAV: {
    paragraphs: [
      "WaterWAV es un script de Python que incrusta una imagen en el espectrograma de un archivo de audio a través de STFT para que la marca de agua aparezca cuando lo cargas en un visor de espectrogramas.",
      "WaterWAV hace que el truco del espectrograma al estilo Aphex Twin sea utilizable sin obligarte a construir el flujo de trabajo de procesamiento de señales desde cero.",
      "La herramienta invierte la máscara, atenúa las frecuencias entre 200 Hz y 10.700 Hz, y genera un nuevo WAV más gráficos de comparación para que puedas inspeccionar la imagen oculta.",
    ],
    languages: ["Python"],
  },
  "ravenbin-cli": {
    paragraphs: [
      "ravenbin-cli es un cliente de línea de comandos en Python que sube archivos a Raven Bin y los descarga a partir de URL completas para compartir.",
      "Permite compartir archivos durante un tiempo limitado sin gestionar el cifrado ni exponer un servidor de archivos local.",
      "Ejecuta el cliente web de Raven en Chromium sin interfaz mediante Playwright, admite la caducidad configurable de las subidas y evita sobrescribir archivos durante la descarga; además, coloca las subidas en el directorio personal para compatibilidad con el sandbox.",
    ],
    languages: ["Python"],
  },
  "rental-search": {
    paragraphs: [
      "Rental-search es una CLI local que captura anuncios de alquiler de portales inmobiliarios españoles, envía fotos y texto a un LLM con capacidad de visión, y produce evaluaciones JSON con evidencia contra un conjunto de criterios configurable.",
      "La búsqueda manual de alquileres te hace releer los mismos anuncios y olvidar qué pisos fallaron qué requisitos, mientras que los portales existentes no ofrecen filtrado estructurado para las restricciones que realmente importan.",
      "Construido en TypeScript con Bun, clona un property-scraper fijado vía Playwright para la extracción de anuncios, valida cada análisis del LLM contra un esquema Zod, y soporta tanto Codex como OpenAI para la evaluación multimodal de fotos.",
    ],
    languages: ["TypeScript"],
  },
  "remind-me-later": {
    paragraphs: [
      "remind me later es un plugin de BetterDiscord que lleva recordatorios privados y locales de mensajes a Discord para que puedas volver a un mensaje cuando llegue la hora.",
      "Discord no tiene una forma integrada de recuperar un mensaje en un momento útil, mientras que los bots y los avisos falsos añaden acceso de red, ruido en el servidor o estado ligado a la cuenta a una tarea que debería ser personal.",
      "El plugin independiente en JavaScript guarda registros por cuenta mediante BdApi.Data, añade programación desde el menú contextual y una bandeja buscable, y admite alertas locales, posponer, notificaciones de escritorio y un sonido sin dependencias de ejecución ni solicitudes de red.",
    ],
    languages: ["JavaScript", "Python", "HTML"],
  },
  "github-open-counts-script": {
    paragraphs: [
      "GitHub Open Counts Script es un userscript de Tampermonkey que añade los recuentos de issues y pull requests abiertos a las tarjetas de repositorios de GitHub para mostrar la actividad de un repositorio de un vistazo.",
      "GitHub muestra tarjetas de repositorios con estrellas y forks, pero no expone la carga actual de issues o pull requests, mientras que un panel del lado del servidor añadiría configuración y estado de red innecesarios para una pequeña mejora personal del navegador.",
      "El userscript independiente en JavaScript observa las páginas dinámicas de GitHub con MutationObserver, obtiene los recuentos públicos de la API de GitHub con concurrencia y caché limitadas, y admite tokens locales opcionales para repositorios privados mediante el menú del gestor de userscripts.",
    ],
    languages: ["JavaScript"],
  },
  revisor: {
    paragraphs: [
      "Revisor es una CLI que clona pull requests y issues de GitHub en espacios de trabajo temporales, ejecuta codex con flujos de trabajo empaquetados y luego informa, parchea o abre un pull request según el comando.",
      "Revisar, depurar y arreglar PRs e issues normalmente requiere clonar repos localmente, instalar dependencias y limpiar después, mientras que los agentes necesitan una salida JSON determinística y flags no interactivos.",
      "La herramienta está escrita en Go con un launcher npm multiplataforma, usa gh para la metadata de GitHub y codex como motor de ejecución con flujos de trabajo de revisión, depuración y corrección empaquetados en el binario.",
    ],
    languages: ["Go", "JavaScript"],
  },
  "telnyx-voice-agent": {
    paragraphs: [
      "Telnyx Voice Agent es un experimento de llamadas salientes con aprobación de un operador que funciona parcialmente.",
      "Realiza llamadas mediante Telnyx y envía las decisiones sensibles al operador mediante notificaciones.",
      "El servicio en Python gestiona webhooks, registros, transcripciones y grabaciones; el repositorio indica que funciona parcialmente.",
    ],
    languages: ["Python", "Dockerfile"],
  },
  "codex-live-voice": {
    paragraphs: [
      "Codex Live Voice añade voz bidireccional en tiempo real a aplicaciones web mediante una sesión local de Codex CLI, sin necesitar una clave API independiente para la sesión de voz.",
      "Las API de voz alojadas suelen requerir credenciales separadas y alejar la gestión de sesiones de la máquina del usuario, mientras que este intermediario reutiliza la cuenta de Codex iniciada y mantiene el audio del navegador en una conexión WebRTC directa.",
      "Un intermediario en Python negocia SDP mediante `codex app-server`, ofrece rutas FastAPI opcionales y se combina con un cliente JavaScript sin compilación para transcripciones, interrupciones, uso y delegación.",
    ],
    languages: ["Python", "JavaScript", "Shell"],
  },
  "rosario": {
    paragraphs: [
      "Rosario es una recepcionista de voz para clínicas que atiende llamadas telefónicas y desde el navegador en el idioma de quien llama. Identifica pacientes, busca disponibilidad y reserva, cambia o cancela citas.",
      "Una consola en React permite al personal revisar grabaciones, transcripciones, decisiones de las herramientas y un calendario compartido de citas. Los pacientes y los cambios confirmados se conservan entre llamadas.",
      "Creado para la competición HackSpain Prosper con un backend en Python y FastAPI, flujos de voz con Pipecat, GPT-Live y una interfaz React. La demo funciona en un solo servidor y guarda los datos clínicos en SQLite.",
    ],
    languages: ["Python", "TypeScript", "CSS", "HTML", "JavaScript", "Shell"],
  },
  "wallapop-cli": {
    paragraphs: [
      "wallapop-cli es un cliente de terminal para buscar anuncios de Wallapop, seguir cambios en búsquedas, artículos y vendedores, y gestionar chats desde tu propia cuenta.",
      "La web es la única forma práctica de usar estos flujos de manera interactiva, mientras que los scripts y agentes necesitan una salida estructurada y una interfaz repetible que no requiera una sesión de navegador para cada comando.",
      "Escrito en Go como binario estático, genera JSON por defecto, importa cookies de sesión del navegador y ofrece filtros, perfiles para varias cuentas, seguimientos basados en eventos, destinos de notificación y comandos de chat.",
    ],
    languages: ["Go", "MDX", "TypeScript", "JavaScript", "CSS", "Shell", "Makefile"],
  },
} as const satisfies Record<string, RepoDescription>;
