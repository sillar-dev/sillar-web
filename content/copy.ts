export const REPO = "https://github.com/sillar-dev/Sillar";
export const DOWNLOAD = `${REPO}/releases/latest`;
export const CONTACT = "support@sillar.dev";

export type Copy = {
  lang: "en" | "es";
  title: string;
  description: string;
  other: { href: string; lang: string; label: string };
  nav: { pages: string; state: string; how: string; build: string };
  heading: string;
  intro: string;
  source: string;
  download: string;
  downloadNote: string;
  lines: string;
  ofTotal: string;
  readCode: string;
  seeAll: (n: number) => string;
  seeFewer: string;
  wholeWall: (n: string) => string;
  lessWall: string;
  partSum: (crates: string, lines: string) => string;
  wallNote: (crates: string, lines: string, commit: string, date: string) => string;
  pages: { heading: string; text: string; items: { file: string; alt: string; caption: string }[] };
  state: { heading: string; text: string; works: string; worksItems: [string, string][]; missing: string; missingItems: [string, string][] };
  how: { heading: string; paragraphs: string[]; name: string };
  privacy: { heading: string; items: [string, string][] };
  agents: { heading: string; text: string };
  build: { heading: string; text: string; needs: string };
  footer: { license: string; site: string; contact: string };
};

export const en: Copy = {
  lang: "en",
  title: "Sillar: a web browser written from scratch in Rust",
  description: "Its own HTML, CSS and JavaScript engines, networking, graphics and interface, with no third-party crates. Free software, in early development.",
  other: { href: "/es", lang: "es", label: "Español" },
  nav: { pages: "Real pages", state: "What works", how: "How it is built", build: "Build it" },
  heading: "A web browser written from scratch in Rust",
  intro: "Its own HTML, CSS and JavaScript engines, its own networking, graphics and interface. Not a Chromium shell, and not one third-party crate. It is early: it opens real websites, but it is not ready for daily use.",
  source: "Source on GitHub",
  download: "Download",
  downloadNote: "For Windows 11, and a preview for Linux. It is not digitally signed yet, so Windows will warn you when you open it.",
  lines: "lines",
  ofTotal: "of the total",
  readCode: "Read its code",
  seeAll: (n) => `See all ${n}`,
  seeFewer: "See fewer",
  wholeWall: (n) => `See the whole wall: ${n} stones`,
  lessWall: "Fold the wall",
  partSum: (crates, lines) => `${crates} stones, ${lines} lines`,
  wallNote: (crates, lines, commit, date) => `Every stone is one of Sillar’s ${crates} crates, and the number cut into it is its lines of Rust: ${lines} in all, tests included. Press a stone to see what it does. Counted at commit ${commit}, ${date}.`,
  pages: {
    heading: "It opens the web as it is",
    text: "Screenshots of the Sillar window, taken on 21 December 2026.",
    items: [
      { file: "wikipedia", alt: "The Wikipedia article about Rust in the Sillar window", caption: "Wikipedia" },
      { file: "todomvc", alt: "The React version of TodoMVC in the Sillar window, with two tasks done and “Ship a browser” still pending", caption: "TodoMVC, in React" },
      { file: "docs-rs", alt: "The docs.rs page of the serde crate in the Sillar window", caption: "docs.rs" },
    ],
  },
  state: {
    heading: "What works, and what does not yet",
    text: "Sillar has had no external security audit. Do not trust it with anything you care about.",
    works: "Works today",
    worksItems: [
      ["JavaScript and WebAssembly", "A bytecode virtual machine with its own garbage collector, and an interpreter for WebAssembly."],
      ["Modern CSS", "Grid, flexbox, cascade layers, container queries, view transitions."],
      ["Graphics", "Canvas, SVG and WebGL 1 and 2, composed in a separate GPU process."],
      ["Media", "Our own decoders for VP9, Opus, FLAC, Vorbis and MP3, and for AV1 still images."],
      ["The browser around it", "Tabs, profiles, incognito, downloads, passwords, passkeys and a PDF viewer."],
    ],
    missing: "Not yet",
    missingItems: [
      ["Linux", "There is a preview, for Wayland. It does not check whether a certificate has been revoked, and has no WebGL or H.264 video."],
      ["Speed in heavy apps", "JavaScript is interpreted, with no JIT, so large web apps are slower than in Chrome."],
      ["Protected video", "No DRM, so no Netflix."],
      ["Calls and extensions", "No video calls and no extensions."],
      ["Screen readers", "They can read the window but not the page yet, and nobody has tried it with a real one."],
      ["Full independence from Windows", "It still decodes H.264, HEVC and AAC, handles TLS and certificates, and compiles shaders for us."],
    ],
  },
  how: {
    heading: "One person directs. AI agents write the code.",
    paragraphs: [
      "Sillar is also an experiment: how far can AI agents get with something as large as a browser? The first commit is from 15 December 2026.",
      "A person sets the goals, the rules and every decision that matters. The agents write the code, the tests and the documentation. The size of each piece, its memory and the few places where unsafe code may live are checked by a tool in the repository.",
    ],
    name: "A sillar is a block of stone cut square to fit the next one. Ashlar, in English.",
  },
  privacy: {
    heading: "Private by default",
    items: [
      ["No telemetry", "The browser does not report what you do to us or to anyone else. Once a day it asks GitHub whether there is a new version, with nothing that identifies you, and you can turn that off."],
      ["Third-party cookies blocked", "From the first run, with nothing to configure."],
      ["Each site in its own process", "Pages run inside a sandbox, apart from each other and from your files."],
    ],
  },
  agents: {
    heading: "For AI agents and scripts",
    text: "Sillar runs without a window, to capture a page or read its text, and has an MCP server so a model can use it. Each run gets a temporary profile that is deleted at the end.",
  },
  build: {
    heading: "Build it yourself",
    text: "The whole browser compiles from its repository. There is nothing else to fetch.",
    needs: "You need Windows 11, stable Rust and the Visual Studio Build Tools.",
  },
  footer: { license: "Free software under the Mozilla Public License 2.0.", site: "This site sets no cookies and loads nothing from other sites.", contact: "Questions, or a security problem to report in private:" },
};

export const es: Copy = {
  lang: "es",
  title: "Sillar: un navegador web escrito desde cero en Rust",
  description: "Motores propios de HTML, CSS y JavaScript, red, gráficos e interfaz propios, sin bibliotecas de terceros. Software libre, en una fase temprana.",
  other: { href: "/", lang: "en", label: "English" },
  nav: { pages: "Páginas reales", state: "Qué funciona", how: "Cómo se hace", build: "Compílalo" },
  heading: "Un navegador web escrito desde cero en Rust",
  intro: "Motores propios de HTML, CSS y JavaScript; red, gráficos e interfaz propios. No es Chromium con otra cara, y no usa ni una biblioteca de terceros. Está en una fase temprana: abre webs reales, pero no está listo para el día a día.",
  source: "Código en GitHub",
  download: "Descargar",
  downloadNote: "Para Windows 11, y una versión preliminar para Linux. Aún no lleva firma digital, así que Windows avisará al abrirlo.",
  lines: "líneas",
  ofTotal: "del total",
  readCode: "Ver su código",
  seeAll: (n) => `Ver las ${n}`,
  seeFewer: "Ver menos",
  wholeWall: (n) => `Ver el muro entero: ${n} piedras`,
  lessWall: "Recoger el muro",
  partSum: (crates, lines) => `${crates} piedras, ${lines} líneas`,
  wallNote: (crates, lines, commit, date) => `Cada piedra es uno de los ${crates} crates de Sillar y lleva grabadas sus líneas de Rust: ${lines} en total, pruebas incluidas. Pulsa una piedra para ver qué hace. Contadas en el commit ${commit}, ${date}.`,
  pages: {
    heading: "Abre la web tal como es",
    text: "Capturas de la ventana de Sillar, hechas el 21 de diciembre de 2026.",
    items: [
      { file: "wikipedia", alt: "El artículo de Wikipedia sobre Rust en la ventana de Sillar", caption: "Wikipedia" },
      { file: "todomvc", alt: "La versión en React de TodoMVC en la ventana de Sillar, con dos tareas hechas y «Ship a browser» pendiente", caption: "TodoMVC, en React" },
      { file: "docs-rs", alt: "La página de docs.rs del crate serde en la ventana de Sillar", caption: "docs.rs" },
    ],
  },
  state: {
    heading: "Qué funciona y qué no, todavía",
    text: "Sillar no ha pasado ninguna auditoría de seguridad externa. No le confíes nada que te importe.",
    works: "Ya funciona",
    worksItems: [
      ["JavaScript y WebAssembly", "Una máquina virtual con su propio recolector de memoria y un intérprete de WebAssembly."],
      ["CSS moderno", "Grid, flexbox, capas, consultas de contenedor y transiciones de vista."],
      ["Gráficos", "Canvas, SVG y WebGL 1 y 2, compuestos en un proceso de GPU aparte."],
      ["Audio y vídeo", "Decodificadores propios de VP9, Opus, FLAC, Vorbis y MP3, y de imágenes AV1."],
      ["El navegador que lo rodea", "Pestañas, perfiles, incógnito, descargas, contraseñas, passkeys y visor de PDF."],
    ],
    missing: "Todavía no",
    missingItems: [
      ["Linux", "Hay una versión preliminar, para Wayland. No comprueba si un certificado ha sido revocado, y no tiene WebGL ni vídeo H.264."],
      ["Velocidad en webs pesadas", "JavaScript se interpreta, sin JIT: las aplicaciones grandes van más lentas que en Chrome."],
      ["Vídeo protegido", "No hay DRM, así que no hay Netflix."],
      ["Llamadas y extensiones", "Sin videollamadas y sin extensiones."],
      ["Lectores de pantalla", "Leen la ventana, pero todavía no la página, y nadie lo ha probado con uno real."],
      ["Independencia total de Windows", "Aún decodifica H.264, HEVC y AAC, se ocupa de TLS y los certificados, y compila los shaders."],
    ],
  },
  how: {
    heading: "Una persona dirige. Agentes de IA escriben el código.",
    paragraphs: [
      "Sillar es también un experimento: ¿hasta dónde llegan los agentes de IA con algo tan grande como un navegador? El primer commit es del 15 de diciembre de 2026.",
      "Una persona marca los objetivos, las reglas y las decisiones importantes. Los agentes escriben el código, las pruebas y la documentación. Una herramienta del repositorio comprueba el tamaño de cada pieza, su memoria y los pocos sitios donde puede haber código unsafe.",
    ],
    name: "Un sillar es un bloque de piedra labrado para encajar con el siguiente.",
  },
  privacy: {
    heading: "Privado de serie",
    items: [
      ["Sin telemetría", "El navegador no cuenta lo que haces, ni a nosotros ni a nadie. Una vez al día pregunta a GitHub si hay versión nueva, sin nada que te identifique, y se puede apagar."],
      ["Cookies de terceros bloqueadas", "Desde el primer arranque, sin configurar nada."],
      ["Cada sitio en su proceso", "Las páginas corren aisladas entre sí y de tus archivos."],
    ],
  },
  agents: {
    heading: "Para agentes de IA y scripts",
    text: "Sillar funciona sin ventana, para capturar una página o leer su texto, y trae un servidor MCP para que lo use un modelo. Cada vez usa un perfil temporal que se borra al terminar.",
  },
  build: {
    heading: "Compílalo tú",
    text: "El navegador entero se compila desde su repositorio. No hay que descargar nada más.",
    needs: "Hacen falta Windows 11, Rust estable y las Visual Studio Build Tools.",
  },
  footer: { license: "Software libre con licencia Mozilla Public License 2.0.", site: "Esta web no usa cookies ni carga nada de otros sitios.", contact: "Dudas, o avisos privados de un fallo de seguridad:" },
};
