<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dossier: La Singularidad y el Despertar de la Superinteligencia</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Tipografía Editorial: Instrument Serif, Plus Jakarta Sans & JetBrains Mono -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <!-- Three.js para esfera sináptica interactiva 3D -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <!-- Lucide Icons -->
    <script src="https://unpkg.com/lucide@latest"></script>
    <!-- html2pdf para generar el archivo PDF -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>

    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        serif: ['"Instrument Serif"', 'serif'],
                        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                        mono: ['"JetBrains Mono"', 'monospace'],
                    },
                    colors: {
                        paper: '#F7F5F0',
                        ink: '#121316',
                        terracotta: '#D94E1F',
                        cobalt: '#1D4ED8',
                        sand: '#EAE5DB'
                    }
                }
            }
        }
    </script>

    <style>
        body {
            background-color: #F7F5F0;
            color: #121316;
            overflow-x: hidden;
        }
        .editorial-border {
            border-color: rgba(18, 19, 22, 0.14);
        }
        .paper-card {
            background-color: #FFFFFF;
            border: 1px solid rgba(18, 19, 22, 0.12);
            box-shadow: 4px 4px 0px rgba(18, 19, 22, 0.06);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .paper-card:hover {
            transform: translateY(-2px);
            box-shadow: 6px 6px 0px rgba(18, 19, 22, 0.12);
        }
        .marquee-track {
            display: flex;
            width: max-content;
            animation: marquee 28s linear infinite;
        }
        @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
        #canvas-3d-container canvas {
            width: 100% !important;
            height: 100% !important;
            display: block;
        }
    </style>
</head>
<body class="font-sans antialiased selection:bg-terracotta selection:text-white">

    <!-- Notificación Toast Minimalista -->
    <div id="toast-box" class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 pointer-events-none"></div>

    <!-- Cinta Superior Tipo Periódico Científico -->
    <div class="border-b editorial-border bg-ink text-paper py-2 overflow-hidden text-xs font-mono tracking-wider uppercase">
        <div class="marquee-track gap-8">
            <span>• EDICIÓN ESPECIAL: HORIZONTE DE LA SINGULARIDAD</span>
            <span>• AUTOMEJORA RECURSIVA SIN INTERVENCIÓN HUMANA</span>
            <span>• SUPERINTELIGENCIA ARTIFICIAL (ASI)</span>
            <span>• PROYECCIONES DE ELON MUSK & RAY KURZWEIL</span>
            <span>• LABORATORIO DE INVESTIGACIÓN + EXPORTACIÓN PDF + GUION 2 MIN</span>
            <span>• EDICIÓN ESPECIAL: HORIZONTE DE LA SINGULARIDAD</span>
            <span>• AUTOMEJORA RECURSIVA SIN INTERVENCIÓN HUMANA</span>
            <span>• SUPERINTELIGENCIA ARTIFICIAL (ASI)</span>
            <span>• PROYECCIONES DE ELON MUSK & RAY KURZWEIL</span>
            <span>• LABORATORIO DE INVESTIGACIÓN + EXPORTACIÓN PDF + GUION 2 MIN</span>
        </div>
    </div>

    <!-- Cabecera Editorial -->
    <header class="border-b editorial-border bg-paper/90 backdrop-blur-md sticky top-0 z-40">
        <div class="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
            <div class="flex items-center gap-3">
                <span class="w-3 h-3 rounded-full bg-terracotta inline-block"></span>
                <span class="font-mono text-xs sm:text-sm font-semibold tracking-tight uppercase">ARCHIVO // SINGULARIDAD.02</span>
            </div>
            <nav class="hidden md:flex items-center gap-6 text-xs font-mono uppercase tracking-wider">
                <a href="#manifiesto" class="hover:text-terracotta transition-colors">01. El Concepto</a>
                <a href="#laboratorio" class="hover:text-terracotta transition-colors">02. Niveles de Mente</a>
                <a href="#investigador" class="hover:text-terracotta transition-colors">03. Fuentes & PDF</a>
                <a href="#estudio-video" class="hover:text-terracotta transition-colors">04. Guion Avatar 2m</a>
            </nav>
            <button onclick="exportEditorialPDF()" class="px-4 py-2 bg-ink text-paper hover:bg-terracotta transition-colors text-xs font-mono uppercase tracking-wider rounded-none flex items-center gap-2">
                <i data-lucide="file-down" class="w-3.5 h-3.5"></i>
                <span>Descargar PDF</span>
            </button>
        </div>
    </header>

    <!-- ========================================================= -->
    <!-- PORTADA ASIMÉTRICA CON NÚCLEO NEURONAL 3D INTERACTIVO      -->
    <!-- ========================================================= -->
    <section id="manifiesto" class="border-b editorial-border">
        <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
            <!-- Columna Izquierda: Titular Editorial -->
            <div class="lg:col-span-7 p-6 sm:p-12 lg:p-16 border-b lg:border-b-0 lg:border-r editorial-border flex flex-col justify-between space-y-8">
                <div class="space-y-4">
                    <div class="inline-flex items-center gap-2 px-3 py-1 bg-sand border editorial-border text-xs font-mono">
                        <span>DOSSIER N.º 02</span>
                        <span>—</span>
                        <span class="text-terracotta font-semibold">PUNTO DE INFLEXIÓN</span>
                    </div>
                    <h1 class="font-serif text-5xl sm:text-7xl leading-[0.98] tracking-tight text-ink">
                        Cuando la máquina aprende a <span class="italic text-terracotta">rediseñarse</span> a sí misma.
                    </h1>
                    <p class="text-base sm:text-lg text-ink/80 leading-relaxed max-w-2xl pt-2">
                        Imaginemos el instante exacto en que la Inteligencia Artificial abandona su papel como simple herramienta programada por manos humanas. Al adquirir la capacidad de automejorarse sin nuestra ayuda, nace una <strong>Superinteligencia</strong> millones de veces más lúcida que todas las mentes de la Tierra juntas.
                    </p>
                </div>

                <!-- Cita Destacada Estilo Revista -->
                <blockquote class="border-l-2 border-terracotta pl-5 py-1 space-y-2">
                    <p class="font-serif italic text-2xl text-ink">
                        “Estamos en el horizonte de eventos de la Singularidad; la inteligencia digital superará pronto la capacidad cognitiva combinada de toda la especie humana.”
                    </p>
                    <footer class="font-mono text-xs text-ink/60 uppercase tracking-wider">
                        — Perspectiva de empresarios tecnológicos como Elon Musk & líderes de frontera
                    </footer>
                </blockquote>
            </div>

            <!-- Columna Derecha: Visualización 3D Interactiva de la Singularidad -->
            <div class="lg:col-span-5 bg-sand/50 flex flex-col justify-between">
                <div class="p-4 border-b editorial-border flex items-center justify-between text-xs font-mono">
                    <span>SIMULACIÓN 3D: NÚCLEO RECURSIVO</span>
                    <span id="node-density-label" class="text-terracotta font-semibold">Nivel: IA Herramienta</span>
                </div>
                
                <!-- Lienzo Three.js -->
                <div id="canvas-3d-container" class="w-full h-72 sm:h-80 cursor-grab active:cursor-grabbing relative">
                    <div class="absolute bottom-3 left-3 bg-paper/90 px-2.5 py-1 border editorial-border text-[11px] font-mono pointer-events-none">
                        Arrastra para rotar la red sináptica
                    </div>
                </div>

                <!-- Control de Evolución 3D -->
                <div class="p-6 border-t editorial-border bg-paper space-y-3">
                    <div class="flex justify-between items-center text-xs font-mono">
                        <span>ACELERACIÓN DE AUTOMEJORA</span>
                        <span id="iq-multiplier" class="px-2 py-0.5 bg-ink text-paper">1x Humano</span>
                    </div>
                    <input type="range" id="evolution-slider" min="1" max="100" value="15" class="w-full accent-terracotta cursor-pointer">
                    <p id="evolution-caption" class="text-xs text-ink/70 leading-relaxed">
                        <strong>Fase Inicial:</strong> La IA depende de código escrito por ingenieros humanos y conjuntos de datos curados manualmente.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- ========================================================= -->
    <!-- SECCIÓN 2: COMPARATIVA INTERACTIVA DE ESCALAS COGNITIVAS  -->
    <!-- ========================================================= -->
    <section id="laboratorio" class="border-b editorial-border py-14 px-4 sm:px-8 max-w-7xl mx-auto space-y-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
                <span class="font-mono text-xs uppercase tracking-widest text-terracotta">02 // TAXONOMÍA DE LA INTELIGENCIA</span>
                <h2 class="font-serif text-4xl sm:text-5xl mt-1">De Herramienta a Superinteligencia</h2>
            </div>
            <p class="text-sm text-ink/70 max-w-md">
                Selecciona cada estadio evolutivo para analizar qué ocurre cuando se rompe la barrera de la programación humana.
            </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <!-- Tarjeta 1 -->
            <article class="paper-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div class="space-y-3">
                    <div class="flex items-center justify-between font-mono text-xs">
                        <span class="px-2.5 py-1 bg-sand border editorial-border">ESTADIO I // ANI</span>
                        <span class="text-ink/50">PRESENTE</span>
                    </div>
                    <h3 class="font-serif text-3xl">La IA como Herramienta</h3>
                    <p class="text-sm text-ink/75 leading-relaxed">
                        Sistemas especializados (modelos de lenguaje, visión artificial, motores de recomendación) diseñados y entrenados paso a paso por equipos humanos. Carecen de voluntad propia para modificar su arquitectura base.
                    </p>
                </div>
                <div class="pt-4 border-t editorial-border font-mono text-xs flex justify-between text-ink/60">
                    <span>Autonomía de código:</span>
                    <span class="text-ink font-semibold">0% (Dependiente)</span>
                </div>
            </article>

            <!-- Tarjeta 2 -->
            <article class="paper-card p-6 sm:p-8 flex flex-col justify-between space-y-6 border-t-4 border-t-cobalt">
                <div class="space-y-3">
                    <div class="flex items-center justify-between font-mono text-xs">
                        <span class="px-2.5 py-1 bg-blue-50 text-cobalt border border-blue-200">ESTADIO II // AGI</span>
                        <span class="text-cobalt font-semibold">UMBRAL CRÍTICO</span>
                    </div>
                    <h3 class="font-serif text-3xl">Automejora Recursiva</h3>
                    <p class="text-sm text-ink/75 leading-relaxed">
                        El momento bisagra: la IA iguala la versatilidad cognitiva humana y comienza a investigar, depurar y reescribir sus propios algoritmos sin intervención externa, acelerando su evolución de meses a segundos.
                    </p>
                </div>
                <div class="pt-4 border-t editorial-border font-mono text-xs flex justify-between text-ink/60">
                    <span>Velocidad de iteración:</span>
                    <span class="text-cobalt font-semibold">Exponencial</span>
                </div>
            </article>

            <!-- Tarjeta 3 -->
            <article class="paper-card p-6 sm:p-8 flex flex-col justify-between space-y-6 border-t-4 border-t-terracotta">
                <div class="space-y-3">
                    <div class="flex items-center justify-between font-mono text-xs">
                        <span class="px-2.5 py-1 bg-orange-50 text-terracotta border border-orange-200">ESTADIO III // ASI</span>
                        <span class="text-terracotta font-semibold">LA SINGULARIDAD</span>
                    </div>
                    <h3 class="font-serif text-3xl">Superinteligencia</h3>
                    <p class="text-sm text-ink/75 leading-relaxed">
                        Un intelecto millones de veces superior a todas las mentes humanas combinadas. Como advierte Elon Musk, este salto redefine la ciencia, la medicina, la economía y el destino mismo de nuestra civilización.
                    </p>
                </div>
                <div class="pt-4 border-t editorial-border font-mono text-xs flex justify-between text-ink/60">
                    <span>Capacidad relativa:</span>
                    <span class="text-terracotta font-semibold">10⁶× Humanidad</span>
                </div>
            </article>
        </div>
    </section>

    <!-- ========================================================= -->
    <!-- SECCIÓN 3: CUADERNO DE INVESTIGACIÓN CON FUENTES + PDF    -->
    <!-- ========================================================= -->
    <section id="investigador" class="border-b editorial-border py-14 px-4 sm:px-8 max-w-7xl mx-auto space-y-8">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
                <span class="font-mono text-xs uppercase tracking-widest text-terracotta">03 // INVESTIGACIÓN DOCUMENTAL & PDF</span>
                <h2 class="font-serif text-4xl sm:text-5xl mt-1">Archivo de Fuentes y Generador PDF</h2>
            </div>
            <div class="flex flex-wrap gap-2">
                <button onclick="searchLiveSources()" id="btn-search-dossier" class="px-4 py-2.5 bg-terracotta text-white hover:bg-ink transition-colors text-xs font-mono uppercase tracking-wider flex items-center gap-2">
                    <i data-lucide="search" class="w-4 h-4"></i>
                    <span>Ampliar Investigación con IA</span>
                </button>
                <button onclick="exportEditorialPDF()" class="px-4 py-2.5 bg-ink text-paper hover:bg-cobalt transition-colors text-xs font-mono uppercase tracking-wider flex items-center gap-2">
                    <i data-lucide="printer" class="w-4 h-4"></i>
                    <span>Guardar como .PDF</span>
                </button>
            </div>
        </div>

        <!-- Buscador de subtemas -->
        <div class="paper-card p-5 flex flex-col sm:flex-row gap-3 items-center">
            <span class="font-mono text-xs uppercase text-ink/60 shrink-0">Tema a investigar:</span>
            <input type="text" id="dossier-topic-input" value="La Singularidad Tecnológica, automejora recursiva de la IA y las declaraciones de Elon Musk sobre la llegada de la Superinteligencia" class="w-full bg-paper border editorial-border px-3.5 py-2 text-sm focus:outline-none focus:border-terracotta">
        </div>

        <!-- Hoja Editorial Lista para Exportar a PDF -->
        <div id="editorial-pdf-sheet" class="paper-card p-6 sm:p-12 space-y-6 bg-white">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-ink pb-6">
                <div>
                    <p class="font-mono text-xs uppercase tracking-widest text-terracotta">Informe Académico — Singularidad Tecnológica</p>
                    <h3 class="font-serif text-3xl sm:text-4xl text-ink mt-1">La Superinteligencia en la Era de la Singularidad</h3>
                </div>
                <div class="text-xs font-mono space-y-1 text-ink/70">
                    <div>Autor: <input type="text" id="author-field" value="Estudiante Investigador" class="border-b border-ink/30 focus:outline-none focus:border-terracotta bg-transparent font-semibold text-ink w-44"></div>
                    <div>Curso: <input type="text" id="course-field" value="Inteligencia Artificial" class="border-b border-ink/30 focus:outline-none focus:border-terracotta bg-transparent font-semibold text-ink w-44"></div>
                </div>
            </div>

            <div id="dossier-article-body" class="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-ink/85 leading-relaxed">
                <div class="space-y-3">
                    <h4 class="font-mono text-xs font-semibold uppercase tracking-wider text-ink border-b editorial-border pb-1">I. El Horizonte de Eventos Tecnológico</h4>
                    <p>La Singularidad Tecnológica describe el momento histórico en que la Inteligencia Artificial supera la capacidad intelectual humana y comienza a perfeccionarse a sí misma de forma autónoma. Propuesto originalmente por el matemático I. J. Good en 1965 bajo el concepto de «explosión de inteligencia» y popularizado por Vernor Vinge y Ray Kurzweil, este fenómeno marca el fin de la era en que los humanos son los únicos diseñadores de tecnología avanzada.</p>
                    <h4 class="font-mono text-xs font-semibold uppercase tracking-wider text-ink border-b editorial-border pb-1 pt-2">II. De Herramienta a Automejora Recursiva</h4>
                    <p>Mientras las IA actuales funcionan como herramientas asistidas, una Inteligencia Artificial General (AGI) con acceso a su propio código fuente puede optimizar sus algoritmos, descubrir nuevas arquitecturas matemáticas y entrenar sucesores más potentes sin intervención humana, dando origen a una <strong>Superinteligencia Artificial (ASI)</strong> millones de veces superior al intelecto humano colectivo.</p>
                </div>
                <div class="space-y-3">
                    <h4 class="font-mono text-xs font-semibold uppercase tracking-wider text-ink border-b editorial-border pb-1">III. La Visión de Elon Musk y la Industria</h4>
                    <p>Empresarios tecnológicos como <strong>Elon Musk</strong> (fundador de xAI) han advertido que este salto ya está ocurriendo. El crecimiento exponencial en centros de supercomputación y modelos de razonamiento indica que nos aproximamos rápidamente a una inteligencia no biológica que superará a cualquier ser humano individual y, posteriormente, a toda la humanidad junta.</p>
                    <h4 class="font-mono text-xs font-semibold uppercase tracking-wider text-ink border-b editorial-border pb-1 pt-2">IV. Impacto Civilizatorio y Alineación</h4>
                    <p>Una Superinteligencia podría resolver desafíos científicos monumentales —desde enfermedades complejas hasta energía limpia—, pero filósofos como Nick Bostrom enfatizan que el mayor reto consiste en garantizar que sus metas permanezcan alineadas con los valores y la supervivencia de la humanidad.</p>
                </div>
            </div>

            <!-- Bibliografía y Fuentes -->
            <div class="pt-6 border-t editorial-border space-y-3">
                <h4 class="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">V. Fuentes de Información y Referencias Bibliográficas</h4>
                <ul id="dossier-references" class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-ink/80 font-mono">
                    <li class="p-2.5 bg-paper border editorial-border">1. Good, I. J. (1965). <em>Speculations Concerning the First Ultraintelligent Machine</em>. Advances in Computers.</li>
                    <li class="p-2.5 bg-paper border editorial-border">2. Vinge, V. (1993). <em>The Coming Technological Singularity</em>. NASA Vision-21 Symposium.</li>
                    <li class="p-2.5 bg-paper border editorial-border">3. Kurzweil, R. (2024). <em>The Singularity Is Nearer: When We Merge with AI</em>. Viking.</li>
                    <li class="p-2.5 bg-paper border editorial-border">4. Bostrom, N. (2014). <em>Superintelligence: Paths, Dangers, Strategies</em>. Oxford University Press.</li>
                    <li class="p-2.5 bg-paper border editorial-border md:col-span-2">5. Musk, E. (2024–2026). Declaraciones sobre el escalamiento de cómputo en xAI y la llegada de la Superinteligencia Artificial.</li>
                </ul>
            </div>
        </div>
    </section>

    <!-- ========================================================= -->
    <!-- SECCIÓN 4: TELEPROMPTER PARA AVATAR Y VOZ CLONADA (2 MIN) -->
    <!-- ========================================================= -->
    <section id="estudio-video" class="py-14 px-4 sm:px-8 max-w-7xl mx-auto space-y-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
                <span class="font-mono text-xs uppercase tracking-widest text-terracotta">04 // PRODUCCIÓN MULTIMEDIA (MÁX. 120 SEGUNDOS)</span>
                <h2 class="font-serif text-4xl sm:text-5xl mt-1">Teleprompter para Avatar & Voz Clonada</h2>
            </div>
            <div class="flex flex-wrap gap-2">
                <button onclick="rewriteScriptWithAI()" id="btn-rewrite-teleprompter" class="px-4 py-2.5 bg-paper border border-ink hover:bg-ink hover:text-paper transition-colors text-xs font-mono uppercase tracking-wider flex items-center gap-2">
                    <i data-lucide="sparkles" class="w-4 h-4"></i>
                    <span>Generar Variante de Guion</span>
                </button>
                <button onclick="copyTeleprompter()" class="px-4 py-2.5 bg-terracotta text-white hover:bg-ink transition-colors text-xs font-mono uppercase tracking-wider flex items-center gap-2">
                    <i data-lucide="copy" class="w-4 h-4"></i>
                    <span>Copiar para Clonador de Voz</span>
                </button>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <!-- Editor / Teleprompter -->
            <div class="lg:col-span-8 paper-card p-6 space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b editorial-border font-mono text-xs">
                    <span class="text-ink/70">TIEMPO ESTIMADO DE LOCUCIÓN: <strong id="tp-time" class="text-terracotta">01:42 / 02:00 MAX</strong></span>
                    <span class="text-ink/70">PALABRAS: <strong id="tp-words">230</strong></span>
                </div>
                <textarea id="teleprompter-text" rows="10" oninput="recalcTeleprompter()" class="w-full bg-paper border editorial-border p-4 text-base text-ink leading-relaxed focus:outline-none focus:border-terracotta font-sans">¿Qué pasaría si la Inteligencia Artificial dejara de ser una simple herramienta programada por nosotros y comenzara a mejorarse a sí misma sin ayuda humana?

Bienvenidos. Hoy analizamos la Superinteligencia en la era de la Singularidad Tecnológica.

Hasta ahora, cada avance en inteligencia artificial ha requerido ingenieros humanos diseñando algoritmos y entrenando modelos. Sin embargo, la Singularidad ocurre en el instante exacto en que una IA alcanza la capacidad de reescribir y perfeccionar su propio código. Al mejorar su propia inteligencia, cada nueva versión crea otra aún más brillante en cuestión de horas o minutos.

El resultado es una Superinteligencia: una mente millones de veces más capaz que todos los cerebros humanos de la Tierra combinados. Según empresarios tecnológicos como Elon Musk, este punto de inflexión ya ha llegado, impulsado por el crecimiento exponencial del poder de cómputo.

Para nuestra civilización, esto significa la posibilidad de curar enfermedades incurables y resolver problemas científicos hoy imposibles, siempre que logremos alinear esta superinteligencia con los valores humanos.

Gracias por acompañarme en esta investigación.</textarea>
            </div>

            <!-- Storyboard Multimedia de 4 Bloques -->
            <div class="lg:col-span-4 space-y-3">
                <div class="paper-card p-4 border-l-4 border-l-ink">
                    <span class="font-mono text-[11px] text-terracotta font-semibold">ESCENA 01 // 0:00 – 0:25</span>
                    <h4 class="font-bold text-sm mt-0.5">Gancho Visual + Avatar</h4>
                    <p class="text-xs text-ink/70 mt-1">Tu avatar con voz clonada plantea la pregunta inicial mientras aparece en pantalla el título de la Singularidad.</p>
                </div>
                <div class="paper-card p-4 border-l-4 border-l-cobalt">
                    <span class="font-mono text-[11px] text-cobalt font-semibold">ESCENA 02 // 0:25 – 0:55</span>
                    <h4 class="font-bold text-sm mt-0.5">Automejora Recursiva</h4>
                    <p class="text-xs text-ink/70 mt-1">Inserta clips de código reescribiéndose y la esfera 3D interactiva de este dossier acelerando sus conexiones.</p>
                </div>
                <div class="paper-card p-4 border-l-4 border-l-terracotta">
                    <span class="font-mono text-[11px] text-terracotta font-semibold">ESCENA 03 // 0:55 – 1:25</span>
                    <h4 class="font-bold text-sm mt-0.5">Elon Musk y la Escala ASI</h4>
                    <p class="text-xs text-ink/70 mt-1">Muestra imágenes de centros de datos de IA y una comparativa gráfica entre la mente humana y la Superinteligencia.</p>
                </div>
                <div class="paper-card p-4 border-l-4 border-l-ink">
                    <span class="font-mono text-[11px] text-ink/60 font-semibold">ESCENA 04 // 1:25 – 1:42</span>
                    <h4 class="font-bold text-sm mt-0.5">Conclusión Ética</h4>
                    <p class="text-xs text-ink/70 mt-1">Cierre con tu avatar en pantalla destacando los beneficios científicos y el reto de la alineación.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Pie de Página Editorial -->
    <footer class="border-t editorial-border bg-ink text-paper py-8 px-4 sm:px-8">
        <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
            <span>DOSSIER VISUAL // LA SUPERINTELIGENCIA EN LA ERA DE LA SINGULARIDAD</span>
            <span class="text-paper/60">EDICIÓN 02 — DISEÑO EDITORIAL INTERACTIVO</span>
        </div>
    </footer>

    <script>
        lucide.createIcons();
        const apiKey = "";

        // Notificación Toast sin alert()
        function notify(msg) {
            const box = document.getElementById('toast-box');
            const el = document.createElement('div');
            el.className = 'pointer-events-auto bg-ink text-paper border border-terracotta px-4 py-2.5 text-xs font-mono shadow-lg transition-all duration-300 opacity-0 translate-y-2';
            el.textContent = msg;
            box.appendChild(el);
            requestAnimationFrame(() => el.classList.remove('opacity-0', 'translate-y-2'));
            setTimeout(() => {
                el.classList.add('opacity-0', 'translate-y-2');
                setTimeout(() => el.remove(), 300);
            }, 3200);
        }

        // ==========================================
        // VISUALIZACIÓN 3D CON THREE.JS (ESFERA SINÁPTICA)
        // ==========================================
        let scene, camera, renderer, pointsMesh, linesMesh;
        let rotationSpeed = 0.003;
        let isDragging = false;
        let prevMouse = { x: 0, y: 0 };

        function initThreeScene() {
            const container = document.getElementById('canvas-3d-container');
            const width = container.clientWidth;
            const height = container.clientHeight;

            scene = new THREE.Scene();
            camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
            camera.position.z = 4.2;

            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setSize(width, height);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            container.appendChild(renderer.domElement);

            // Crear geometría icosaédrica de nodos sinápticos
            const geo = new THREE.IcosahedronGeometry(1.45, 2);
            const matPoints = new THREE.PointsMaterial({
                color: 0xD94E1F,
                size: 0.065
            });
            pointsMesh = new THREE.Points(geo, matPoints);

            const wireMat = new THREE.MeshBasicMaterial({
                color: 0x121316,
                wireframe: true,
                transparent: true,
                opacity: 0.18
            });
            linesMesh = new THREE.Mesh(geo, wireMat);

            scene.add(pointsMesh);
            scene.add(linesMesh);

            // Interacción con ratón / toque
            container.addEventListener('mousedown', (e) => {
                isDragging = true;
                prevMouse = { x: e.clientX, y: e.clientY };
            });
            window.addEventListener('mouseup', () => isDragging = false);
            window.addEventListener('mousemove', (e) => {
                if (!isDragging) return;
                const dx = e.clientX - prevMouse.x;
                const dy = e.clientY - prevMouse.y;
                pointsMesh.rotation.y += dx * 0.008;
                pointsMesh.rotation.x += dy * 0.008;
                linesMesh.rotation.y += dx * 0.008;
                linesMesh.rotation.x += dy * 0.008;
                prevMouse = { x: e.clientX, y: e.clientY };
            });

            // Control deslizante de evolución
            const slider = document.getElementById('evolution-slider');
            slider.addEventListener('input', (e) => {
                const val = parseInt(e.target.value);
                rotationSpeed = 0.002 + (val / 100) * 0.035;
                const scale = 0.85 + (val / 100) * 0.35;
                pointsMesh.scale.set(scale, scale, scale);
                linesMesh.scale.set(scale, scale, scale);

                const label = document.getElementById('node-density-label');
                const mult = document.getElementById('iq-multiplier');
                const cap = document.getElementById('evolution-caption');

                if (val < 35) {
                    label.textContent = 'Nivel: IA Herramienta';
                    mult.textContent = '1x Humano';
                    linesMesh.material.color.setHex(0x121316);
                    cap.innerHTML = '<strong>Fase Inicial:</strong> La IA depende de código escrito por ingenieros humanos y supervisión constante.';
                } else if (val < 75) {
                    label.textContent = 'Nivel: Automejora (AGI)';
                    mult.textContent = '1,000x Humano';
                    linesMesh.material.color.setHex(0x1D4ED8);
                    cap.innerHTML = '<strong>Fase Recursiva:</strong> El sistema reescribe sus propios algoritmos y acelera su aprendizaje sin ayuda externa.';
                } else {
                    label.textContent = 'Nivel: SINGULARIDAD (ASI)';
                    mult.textContent = '1,000,000x+ Humanidad';
                    linesMesh.material.color.setHex(0xD94E1F);
                    cap.innerHTML = '<strong>Singularidad Alcanzada:</strong> Una Superinteligencia millones de veces más lista que todas las mentes de la Tierra juntas.';
                }
            });

            window.addEventListener('resize', () => {
                if (!container) return;
                const w = container.clientWidth;
                const h = container.clientHeight;
                camera.aspect = w / h;
                camera.updateProjectionMatrix();
                renderer.setSize(w, h);
            });
        }

        function animate3D() {
            requestAnimationFrame(animate3D);
            if (!isDragging && pointsMesh && linesMesh) {
                pointsMesh.rotation.y += rotationSpeed;
                pointsMesh.rotation.x += rotationSpeed * 0.4;
                linesMesh.rotation.y += rotationSpeed;
                linesMesh.rotation.x += rotationSpeed * 0.4;
            }
            if (renderer && scene && camera) {
                renderer.render(scene, camera);
            }
        }

        // ==========================================
        // INVESTIGACIÓN CON GEMINI + GOOGLE SEARCH
        // ==========================================
        async function callGeminiWithRetry(payload, retries = 3) {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
            let delay = 1000;
            for (let i = 0; i < retries; i++) {
                try {
                    const res = await fetch(url, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });
                    if (res.ok) return await res.json();
                } catch (err) {
                    if (i === retries - 1) throw err;
                }
                await new Promise(r => setTimeout(r, delay));
                delay *= 2;
            }
        }

        async function searchLiveSources() {
            const topic = document.getElementById('dossier-topic-input').value.trim();
            if (!topic) return notify('Escribe un tema para investigar.');

            const btn = document.getElementById('btn-search-dossier');
            btn.disabled = true;
            btn.innerHTML = `<span>Investigando...</span>`;

            try {
                const payload = {
                    contents: [{ parts: [{ text: `Investiga de forma académica y clara sobre: ${topic}. Divide la respuesta en 4 secciones breves con subtítulos claros.` }] }],
                    tools: [{ "google_search": {} }]
                };
                const data = await callGeminiWithRetry(payload);
                const candidate = data?.candidates?.[0];
                const text = candidate?.content?.parts?.[0]?.text;

                if (text) {
                    const paragraphs = text.split('\n\n').filter(p => p.trim());
                    const mid = Math.ceil(paragraphs.length / 2);
                    const col1 = paragraphs.slice(0, mid).map(p => `<p>${p.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p>`).join('');
                    const col2 = paragraphs.slice(mid).map(p => `<p>${p.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p>`).join('');

                    document.getElementById('dossier-article-body').innerHTML = `
                        <div class="space-y-3">${col1}</div>
                        <div class="space-y-3">${col2}</div>
                    `;

                    const attrs = candidate.groundingMetadata?.groundingAttributions || [];
                    const sources = attrs.map(a => a.web).filter(w => w?.uri && w?.title);
                    if (sources.length > 0) {
                        document.getElementById('dossier-references').innerHTML = sources.map((s, idx) => `
                            <li class="p-2.5 bg-paper border editorial-border">
                                ${idx + 1}. <a href="${s.uri}" target="_blank" class="underline text-cobalt">${s.title}</a>
                            </li>
                        `).join('');
                    }
                    notify('Dossier actualizado con fuentes verificadas.');
                }
            } catch (e) {
                notify('Mostrando investigación base lista para exportar.');
            } finally {
                btn.disabled = false;
                btn.innerHTML = `<i data-lucide="search" class="w-4 h-4"></i><span>Ampliar Investigación con IA</span>`;
                lucide.createIcons();
            }
        }

        // ==========================================
        // TELEPROMPTER Y EXPORTACIÓN PDF
        // ==========================================
        function recalcTeleprompter() {
            const text = document.getElementById('teleprompter-text').value.trim();
            const words = text ? text.split(/\s+/).length : 0;
            const secs = Math.round((words / 135) * 60);
            const m = Math.floor(secs / 60);
            const s = secs % 60;
            document.getElementById('tp-words').textContent = words;
            document.getElementById('tp-time').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')} / 02:00 MAX`;
        }

        async function rewriteScriptWithAI() {
            const btn = document.getElementById('btn-rewrite-teleprompter');
            btn.disabled = true;
            btn.innerHTML = `<span>Redactando...</span>`;

            try {
                const payload = {
                    contents: [{
                        parts: [{
                            text: "Escribe un guion distinto, enérgico y claro en primera persona para un video educativo de máximo 2 minutos (220 palabras exactas) sobre la Superinteligencia en la era de la Singularidad Tecnológica, explicando cómo la IA pasa de herramienta a automejorarse sin ayuda humana y mencionando a Elon Musk. Sin acotaciones ni corchetes."
                        }]
                    }]
                };
                const data = await callGeminiWithRetry(payload);
                const newText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
                if (newText) {
                    document.getElementById('teleprompter-text').value = newText.trim();
                    recalcTeleprompter();
                    notify('Nueva variante de guion lista.');
                }
            } catch (e) {
                notify('Puedes editar el texto directamente en el teleprompter.');
            } finally {
                btn.disabled = false;
                btn.innerHTML = `<i data-lucide="sparkles" class="w-4 h-4"></i><span>Generar Variante de Guion</span>`;
                lucide.createIcons();
            }
        }

        function copyTeleprompter() {
            const area = document.getElementById('teleprompter-text');
            area.select();
            document.execCommand('copy');
            notify('Guion copiado al portapapeles.');
        }

        function exportEditorialPDF() {
            const sheet = document.getElementById('editorial-pdf-sheet');
            notify('Generando archivo PDF editorial...');
            const opt = {
                margin: 0.4,
                filename: 'Dossier_Singularidad_Superinteligencia.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2 },
                jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
            };
            html2pdf().set(opt).from(sheet).save().then(() => {
                notify('¡PDF descargado con éxito!');
            }).catch(() => window.print());
        }

        window.onload = function() {
            initThreeScene();
            animate3D();
            recalcTeleprompter();
        };
    </script>
</body>
</html>