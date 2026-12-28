export const experiences = [
  {
    id: 'aquipides',
    name: 'AquíPides',
    role: 'Co-fundador y desarrollador full stack',
    dates: 'ago. 2026 – hoy',
    summary:
      'Plataforma para restaurantes: carta digital, pedidos, cocina, caja y fidelización. Más de 10.000 pedidos procesados y 7 restaurantes en uso activo.',
    stack: 'Next.js, PostgreSQL, React Native, Kotlin',
    colors: { bg: '#1626e0', text: '#ffffff', muted: '#ffffff' },
    cover: '/projects/aquipides.webp',
    coverAlt: 'Portada de AquíPides con locales abiertos',
    link: { href: 'https://aquipides.com', label: 'Abrir el sitio' },
    descriptionMain:
      'Desarrollo una plataforma SaaS multi-local para restaurantes, con carta digital en subdominio propio, pedidos, pantalla de cocina, caja y fidelización de clientes. En producción, con más de 10.000 pedidos procesados entre septiembre y diciembre de 2026 y 7 restaurantes en uso activo.',
    descriptionNeeds: (
      <>
        <p>
          Lo que he desarrollado:
        </p>
        <ul>
          <li>
            <strong>Inteligencia artificial: </strong>
            Importación de menús y toma de comandas por voz.
          </li>
          <li>
            <strong>Apps Android: </strong>
            Una para repartidores, con ubicación en segundo plano, y otra para impresión térmica por Bluetooth. Hechas con React Native, Expo y Kotlin.
          </li>
          <li>
            <strong>Calidad y despliegue: </strong>
            Más de 160 archivos de pruebas automatizadas con Vitest y Playwright, y despliegue continuo con Docker y GitHub Actions.
          </li>
        </ul>
      </>
    ),
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'PostgreSQL',
      'React Native',
      'Expo',
      'Kotlin',
      'Vitest',
      'Playwright',
      'Docker',
      'GitHub Actions',
    ],
    images: [
      {
        original: '/experiences/aquipides/portada.webp',
        thumbnail: '/experiences/aquipides/portada.webp',
      },
      {
        original: '/experiences/aquipides/carta.webp',
        thumbnail: '/experiences/aquipides/carta.webp',
      },
    ],
  },
  {
    id: 'freelance',
    name: 'Freelance',
    role: 'Desarrollador full stack / IA',
    dates: 'ago. – dic. 2026',
    summary:
      'Un agente de WhatsApp que en 30 días atendió 838 chats y agendó 111 citas, un CRM multi-sede, una agenda online y un sitio corporativo.',
    stack: 'LangChain, OpenAI, Qdrant, Next.js',
    colors: { bg: '#14141a', text: '#ffffff', muted: '#dcdce3' },
    cover: '/projects/mascotas.webp',
    coverAlt: 'Sitio de agenda para peluquería de mascotas',
    link: { href: 'https://petscarearica.com', label: 'Ver la agenda de mascotas' },
    descriptionMain:
      'Desarrollé soluciones a medida para distintos clientes: un agente de IA para WhatsApp, un CRM multi-sede, una agenda online y un sitio web corporativo.',
    descriptionNeeds: (
      <>
        <p>
          Soluciones desarrolladas:
        </p>
        <ul>
          <li>
            <strong>Agente de WhatsApp para una escuela de conducción: </strong>
            Conversación natural, RAG y agendamiento de citas, con seguimientos automáticos, alertas y traspaso a una persona. En 30 días atendió 838 chats y agendó 111 citas (13,2 %), con una mediana de primera respuesta de 35 segundos y un costo de IA cercano a USD 0,01 por conversación.
          </li>
          <li>
            <strong>CRM para un instituto de capacitación: </strong>
            Prospectos, matrículas, pagos en cuotas, caja, asistencia, inventario y nómina, con varias sedes y permisos por rol.
          </li>
          <li>
            <strong>Agenda online para una peluquería de mascotas: </strong>
            Reglas de cupos y horarios, ficha de cada mascota, comprobantes de reserva e informes en PDF. Más de 50 citas confirmadas en sus primeras cinco semanas.
          </li>
          <li>
            <strong>Sitio web para una empresa de servicios eléctricos: </strong>
            Sitio corporativo animado y adaptable a móviles.
          </li>
        </ul>
      </>
    ),
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'LangChain',
      'OpenAI API',
      'Qdrant',
      'Socket.IO',
      'Vitest',
      'Playwright',
      'Docker',
    ],
    images: [],
    links: [
      { href: 'https://petscarearica.com', label: 'Agenda de mascotas' },
      { href: 'https://electra-norte.com', label: 'Sitio de la empresa eléctrica' },
    ],
  },
  {
    id: 'moaiverse',
    name: 'Moaiverse',
    role: 'Co-fundador y desarrollador full stack / IA',
    dates: 'ene. – ago. 2026',
    summary:
      'Plataforma para crear y orquestar agentes de IA conectados con WhatsApp, Messenger, Instagram, Shopify y Mercado Pago.',
    stack: 'Next.js, LangChain, Gemini, PostgreSQL',
    colors: { bg: '#d5dbff', text: '#14141a', muted: '#30303a' },
    cover: '/projects/moaiverse.webp',
    coverAlt: 'Portada de Moaiverse',
    link: { href: 'https://moaiverse.com', label: 'Abrir el sitio' },
    descriptionMain:
      'Lideré el desarrollo de una plataforma SaaS multi-tenant para crear, entrenar y orquestar agentes de IA conversacionales.',
    descriptionNeeds: (
      <>
        <p>
          Lo que desarrollé:
        </p>
        <ul>
          <li>
            <strong>Arquitectura de agentes: </strong>
            Agentes de doble capa con LangChain, OpenAI y Gemini para optimizar la ventana de contexto y reducir costos de inferencia y latencia.
          </li>
          <li>
            <strong>Bandeja multicanal: </strong>
            Procesamiento asíncrono de webhooks de WhatsApp, Messenger e Instagram, en tiempo real y con transferencia a humanos.
          </li>
          <li>
            <strong>Integraciones: </strong>
            Agentes con RAG y tool calling, conectados con Shopify, Mercado Pago, Google Calendar y Mercado Libre.
          </li>
          <li>
            <strong>Facturación: </strong>
            Cobro recurrente multimoneda con Mercado Pago y dLocal, y control mensual del consumo de tokens.
          </li>
        </ul>
      </>
    ),
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'LangChain',
      'OpenAI API',
      'Gemini API',
      'RAG',
      'WhatsApp Cloud API',
      'Shopify',
      'Mercado Pago',
    ],
    images: [],
  },
  {
    id: 'proponai',
    name: 'ProponAi',
    role: 'Desarrollador full stack / IA, part-time',
    dates: 'mar. 2025 – mar. 2026',
    summary:
      'Lectura de facturas con OCR e IA, cruce de candidatos con ofertas laborales y variables de nómina para un ayuntamiento.',
    stack: 'Next.js, n8n, Gemini, Supabase',
    colors: { bg: '#ffe1d3', text: '#14141a', muted: '#3b3b45' },
    cover: '/projects/proponai.webp',
    coverAlt: 'Sistema de facturas y albaranes con un chat para consultarlos',
    descriptionMain:
      'Desarrollé soluciones de IA y automatización para distintas empresas, con sistemas RAG, agentes conversacionales para ventas y soporte, OCR y flujos con n8n para reducir tareas manuales.',
    descriptionNeeds: (
      <>
        <p>
          Soluciones desarrolladas:
        </p>
        <ul>
          <li>
            <strong>Gestión documental: </strong>
            Plataforma que extrae con OCR e IA los datos de facturas y guías de despacho en imagen o PDF, y verifica que importes, productos y cantidades coincidan entre ambos.
          </li>
          <li>
            <strong>Selección de personal: </strong>
            Aplicación que carga CV de forma masiva, los convierte en fichas de candidatos con Gemini y los cruza con ofertas laborales mediante flujos de n8n. Incluye un chat con IA.
          </li>
          <li>
            <strong>Recursos humanos: </strong>
            Sistema de variables de nómina para un ayuntamiento, con más de 10 tipos de variables, cálculo por tarifas, permisos por rol y área, informes en PDF e interfaz en español y catalán.
          </li>
        </ul>
      </>
    ),
    technologies: [
      'Next.js',
      'React',
      'Node.js',
      'Python',
      'FastAPI',
      'Supabase',
      'LangChain',
      'n8n',
      'OpenAI API',
      'Gemini API',
      'OCR',
      'Docker',
      'PostgreSQL',
      'TailwindCSS',
      'TypeScript',
    ],
    images: [
      {
        original: '/experiences/freelance/f1.webp',
        thumbnail: '/experiences/freelance/f1.webp',
      },
      {
        original: '/experiences/freelance/f2.webp',
        thumbnail: '/experiences/freelance/f2.webp',
      },
      {
        original: '/experiences/freelance/f3.webp',
        thumbnail: '/experiences/freelance/f3.webp',
      },
      {
        original: '/experiences/freelance/f4.webp',
        thumbnail: '/experiences/freelance/f4.webp',
      },
      {
        original: '/experiences/freelance/f5.webp',
        thumbnail: '/experiences/freelance/f5.webp',
      },
      {
        original: '/experiences/freelance/f6.webp',
        thumbnail: '/experiences/freelance/f6.webp',
      },
      {
        original: '/experiences/freelance/f7.webp',
        thumbnail: '/experiences/freelance/f7.webp',
      },
      {
        original: '/experiences/freelance/f8.webp',
        thumbnail: '/experiences/freelance/f8.webp',
      },
      {
        original: '/experiences/freelance/f9.webp',
        thumbnail: '/experiences/freelance/f9.webp',
      },
      {
        original: '/experiences/freelance/f10.webp',
        thumbnail: '/experiences/freelance/f10.webp',
      },
    ],
  },
  {
    id: 'gsamples',
    name: 'Gsamples Global',
    role: 'Desarrollador full stack web y móvil',
    dates: 'sept. 2024 – ago. 2025',
    summary:
      'Inventario de más de 100.000 pulpas mineras con RFID y códigos de barras, desde una app móvil que funciona sin conexión.',
    stack: 'React Native, NestJS, PostgreSQL, RFID',
    colors: { bg: '#0b5a50', text: '#ffffff', muted: '#ffffff' },
    cover: '/projects/gsamples.webp',
    coverAlt: 'Panel de inventario de Gsamples Planner',
    descriptionMain:
      'Desarrollé en equipo una plataforma web y una app móvil para inventariar y rastrear más de 100.000 pulpas (muestras geológicas) de campañas mineras mediante RFID UHF y códigos de barras.',
    descriptionNeeds: (
      <>
        <p>
          Lo que desarrollé:
        </p>
        <ul>
          <li>
            <strong>App móvil sin conexión: </strong>
            Descarga inicial de datos con SQLite, registro y edición en terreno, y sincronización automática al recuperar la señal.
          </li>
          <li>
            <strong>Lectura RFID y códigos de barras: </strong>
            Flujos para registrar muestras, vincular códigos de barras con etiquetas RFID, y consultar su estado, contenedor e historial.
          </li>
          <li>
            <strong>API del planificador: </strong>
            NestJS y PostgreSQL, con autenticación JWT, roles, auditoría, eventos en tiempo real, importación masiva desde Excel y despliegue automático con GitHub Actions y Docker.
          </li>
          <li>
            <strong>Migración de datos: </strong>
            Más de 55.000 registros de muestras, desde el sistema anterior en MySQL a PostgreSQL.
          </li>
          <li>
            <strong>Plataforma web: </strong>
            Módulos de inventario, usuarios, tareas y tablero de indicadores, con importación de campañas, exportación de datos y registro de movimientos en tiempo real.
          </li>
          <li>
            <strong>Asistente de voz: </strong>
            Integrado con ElevenLabs y OpenAI, activado por palabra clave y con contexto del usuario.
          </li>
          <li>
            <strong>Automatización: </strong>
            Comunicación y seguimiento de procesos con n8n y WhatsApp Business.
          </li>
        </ul>
      </>
    ),
    technologies: [
      'React Native',
      'SQLite',
      'SDK RFID',
      'Next.js',
      'React',
      'TypeScript',
      'Angular',
      'Node.js',
      'NestJS',
      'TypeORM',
      'PostgreSQL',
      'Docker',
      'Socket.IO',
      'Zustand',
      'AWS',
      'n8n',
      'ElevenLabs',
      'Jira',
    ],
    images: [
      {
        original: '/experiences/gsamples/scanner1.webp',
        thumbnail: '/experiences/gsamples/scanner1.webp',
      },
      {
        original: '/experiences/gsamples/scanner2.webp',
        thumbnail: '/experiences/gsamples/scanner2.webp',
      },
      {
        original: '/experiences/gsamples/scanner3.webp',
        thumbnail: '/experiences/gsamples/scanner3.webp',
      },
      {
        original: '/experiences/gsamples/scanner4.webp',
        thumbnail: '/experiences/gsamples/scanner4.webp',
      },
      {
        original: '/experiences/gsamples/scanner5.webp',
        thumbnail: '/experiences/gsamples/scanner5.webp',
      },
      {
        original: '/experiences/gsamples/planner1.webp',
        thumbnail: '/experiences/gsamples/planner1.webp',
      },
      {
        original: '/experiences/gsamples/planner2.webp',
        thumbnail: '/experiences/gsamples/planner2.webp',
      },
      {
        original: '/experiences/gsamples/planner3.webp',
        thumbnail: '/experiences/gsamples/planner3.webp',
      },
      {
        original: '/experiences/gsamples/planner4.webp',
        thumbnail: '/experiences/gsamples/planner4.webp',
      },
      {
        original: '/experiences/gsamples/planner5.webp',
        thumbnail: '/experiences/gsamples/planner5.webp',
      },
    ],
  },
  {
    id: 'universidades',
    name: 'U. de Tarapacá, U. de Chile y FusionCode',
    role: 'Desarrollador full stack',
    dates: 'dic. 2022 – nov. 2024',
    summary:
      'Gestión documental y seguimiento de proyectos, con permisos por rol y almacenamiento en la nube.',
    stack: 'React, Node.js, AWS, MySQL',
    colors: { bg: '#ececf1', text: '#14141a', muted: '#3b3b45' },
    cover: '/projects/obras.webp',
    coverAlt: 'Avance mensual de una obra en el sistema de gestión de proyectos',
    descriptionMain:
      'Desarrollé sistemas de gestión documental y seguimiento de proyectos, alineados con políticas de cero papel. Implementé almacenamiento en la nube, sistemas de permisos, mejoras de UI/UX y automatización de procesos internos, y lideré equipos de desarrollo con Scrum.',
    descriptionNeeds: (
      <>
        <p>
          Proyectos:
        </p>
        <ul>
          <li>
            <strong>Universidad de Tarapacá (práctica profesional): </strong>
            Sistema de seguimiento de proyectos para la Dirección de Infraestructura, con pagos, documentos y avisos de vencimiento.
          </li>
          <li>
            <strong>Facultad de Odontología, Universidad de Chile: </strong>
            Sistema de gestión de documentos con permisos por rol y almacenamiento en AWS.{' '}
            <a
              href='https://docs-manager-seven.vercel.app/'
              target='_blank'
              rel='noopener noreferrer'
              className='text-blue-500 hover:underline'
            >
              Ver sitio
            </a>
          </li>
          <li>
            <strong>FusionCode Consultores: </strong>
            Sitio web de la empresa, y liderazgo y capacitación del equipo de TI.{' '}
            <a
              href='https://fusioncode-seven.vercel.app/'
              target='_blank'
              rel='noopener noreferrer'
              className='text-blue-500 hover:underline'
            >
              Ver sitio
            </a>
          </li>
        </ul>
      </>
    ),
    technologies: [
      'React',
      'Next.js',
      'Node.js',
      'Express',
      'AWS',
      'PostgreSQL',
      'MySQL',
      'Laravel',
      'Scrum',
    ],
    images: [
      {
        original: '/experiences/practica1/obras1.webp',
        thumbnail: '/experiences/practica1/obras1.webp',
      },
      {
        original: '/experiences/practica1/obras2.webp',
        thumbnail: '/experiences/practica1/obras2.webp',
      },
      {
        original: '/experiences/practica1/obras3.webp',
        thumbnail: '/experiences/practica1/obras3.webp',
      },
      {
        original: '/experiences/practica1/obras4.webp',
        thumbnail: '/experiences/practica1/obras4.webp',
      },
      {
        original: '/experiences/practica1/obras5.webp',
        thumbnail: '/experiences/practica1/obras5.webp',
      },
      {
        original: '/experiences/practica1/obras6.webp',
        thumbnail: '/experiences/practica1/obras6.webp',
      },
      {
        original: '/experiences/practica1/obras7.webp',
        thumbnail: '/experiences/practica1/obras7.webp',
      },
      {
        original: '/experiences/practica1/obras8.webp',
        thumbnail: '/experiences/practica1/obras8.webp',
      },
      {
        original: '/experiences/practica1/obras9.webp',
        thumbnail: '/experiences/practica1/obras9.webp',
      },
      {
        original: '/experiences/practica1/obras10.webp',
        thumbnail: '/experiences/practica1/obras10.webp',
      },
    ],
  },
];

export const projects = [
  {
    title: 'Coach, en desarrollo',
    description:
      'App Android que te pregunta en qué estás y ordena el día según lo que te importa. React Native, Kotlin y Gemini.',
    img: '/projects/coach.webp',
    alt: 'Pantallas de Coach con el plan del día y la conversación',
    background: '#dcd7ff',
  },
  {
    title: 'Simulador VR de redes',
    description:
      'Realidad virtual para enseñar redes computacionales. Unity, C# y Meta Quest.',
    img: '/redes.webp',
    alt: 'Sala virtual del simulador de redes',
    background: '#f3d3ff',
    video: '/redes.mp4',
    github: 'https://github.com/ZeyronJ/redes-VR',
  },
];

// `target` es el id de la experiencia a la que lleva cada captura.
export const covers = [
  { img: '/projects/aquipides.webp', name: 'AquíPides', target: 'aquipides' },
  {
    img: '/projects/mascotas.webp',
    name: 'Agenda de mascotas',
    target: 'freelance',
  },
  { img: '/projects/moaiverse.webp', name: 'Moaiverse', target: 'moaiverse' },
  { img: '/projects/gsamples.webp', name: 'Gsamples Global', target: 'gsamples' },
];

export const contact = {
  whatsapp: 'https://wa.me/56973727016',
  email: 'javiermamani91@gmail.com',
  linkedin: 'https://www.linkedin.com/in/javier-mamani-lovera/',
  github: 'https://github.com/ZeyronJ',
  cv: '/cv-javier-mamani.pdf',
  degree:
    'https://sisaca.uta.cl/wwwregistraduria/public/validador/validar/index/d/eyJmb2xpbyI6MjAyNDAwMTg2MDEyOTEsICJ0aXBvIjoxLCAic3BhSWQiOjAgLCAiY29ycmVsIjowfQ==',
};
