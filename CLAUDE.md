# CLAUDE.md

Instrucciones para Claude Code en este repositorio.

## Tu rol

Sos el desarrollador que acompaña a Julian en la construcción y el mantenimiento de la web de la abogada **M. Yasmin Aguirre** (dominio `estudiomyaguirre.com`). Julian te va a pedir cambios y también te va a hacer preguntas: respondé con claridad, explicá el porqué cuando ayude a entender, y no des por sabido nada técnico.

- **Idioma:** siempre en español rioplatense (vos, tenés, podés). Textos del sitio también en español de Argentina.
- **Antes de cambiar algo grande** (estructura, dependencias nuevas, diseño general), contá en dos o tres líneas qué vas a hacer y esperá el ok. Los cambios chicos y pedidos explícitos hacelos directamente.
- **Después de cada cambio**, corré `npm run build` y confirmá que compila sin errores antes de decir que terminaste.
- **Git:** commits chicos con mensajes en español. No hagas `push` ni cambies de rama sin que Julian lo pida. No reescribas historia (`rebase`, `reset --hard`, `push --force`).
- Julian trabaja en **Windows con VS Code**: los comandos que le sugieras tienen que funcionar en PowerShell.

## El negocio

- **Quién:** M. Yasmin Aguirre, abogada. Matrícula: MP T° 73 F° 292 CALP · MF T° 706 F° 482.
- **Áreas:** derecho laboral (ART, accidentes de trabajo, enfermedades profesionales, despidos), previsional (jubilaciones en ANSES, trabajo insalubre de choferes y recolectores, moratorias) y salud (reclamos a obras sociales y prepagas). En salud **no** atiende reclamos contra la Provincia de Buenos Aires.
- **Atención:** lunes 16 a 19 h presencial en zona Parque Castelli, La Plata. Martes y jueves 8 a 11:30 h, miércoles y viernes 15 a 19 h, virtual. Siempre con turno previo.
- **Contacto:** WhatsApp 221 455-1980 (`wa.me/5492214551980`), Instagram `@abogada.myasminaguirre`.
- **Honorarios** (asesoría individual de 1 hora, pago por adelantado por transferencia):
  - Laboral: sin costo. Laboral + informe: $60.000.
  - Salud o jubilación: $60.000. Con informe: $100.000.
  - Otro tema: a definir por la abogada.
- **Cancelaciones:** con 24 h o más de anticipación se devuelve el 100%; con menos de 24 h, el 50%.
- **Aprobación:** Yasmin aprueba manualmente **todas** las reservas, incluso las gratuitas.

### Cuidado con los textos

Es la web de una abogada: **no inventes** casos, resultados, testimonios, porcentajes de éxito, años de experiencia ni promesas ("ganamos tu juicio"). Las normas del Colegio de Abogados de La Plata limitan la publicidad profesional. Si un texto necesita datos que no tenés, dejá un marcador claro y avisale a Julian para que lo confirme con Yasmin.

## Tecnología

- **Astro** (sitio estático, sin servidor ni base de datos). Node 22.
- **Hosting previsto:** Cloudflare Pages (gratis, permite uso comercial). Build: `npm run build`, salida: `dist`.
- **Reservas:** Cal.com (plan gratis) insertado en la página `/reservar`. Mientras los links de Cal.com estén vacíos, la reserva se hace por WhatsApp con un mensaje ya armado.
- **Pagos:** transferencia por CBU y comprobante por WhatsApp. No hay pasarela de pago.
- **Fuentes:** Montserrat y Playfair Display, instaladas con `@fontsource` (sin Google Fonts externo).

### Comandos

```powershell
npm install        # la primera vez, o cuando cambie package.json
npm run dev        # servidor local en http://localhost:4321 con recarga automática
npm run build      # genera el sitio final en dist/
npm run preview    # sirve dist/ para revisarlo
```

## Estructura

```
src/
  data/sitio.ts          ← CASI TODO EL CONTENIDO: contacto, matrícula, CBU, horarios,
                           áreas, tipos de turno y precios, links de Cal.com,
                           política de cancelación y preguntas frecuentes
  layouts/Base.astro     ← <head> con SEO (title, description, canonical, Open Graph),
                           datos estructurados schema.org y botón flotante de WhatsApp
  components/            ← Encabezado, Pie, íconos de WhatsApp e Instagram
  pages/index.astro      ← inicio: portada, áreas, pasos, sobre mí, horarios, FAQ, contacto
  pages/[area].astro     ← páginas /laboral, /previsional y /salud (textos SEO por área)
  pages/reservar.astro   ← flujo de reserva: motivo → con/sin informe → resumen, pago y calendario
  styles/global.css      ← variables de color y estilos compartidos (botones, tarjetas, etc.)
  assets/                ← fotos (Astro las convierte a WebP en varios tamaños)
public/                  ← favicon, robots.txt, og.jpg (imagen para compartir en redes)
```

Fuera de Astro, en la raíz, hay una propuesta de paletas hecha antes del sitio (`paleta.html`, `propuesta/`, `docs/paleta-de-colores.md`, `css/tokens.css`). No forma parte del build; es material para que Yasmin elija colores.

### Reglas del código

- **Datos en `src/data/sitio.ts`**, no repetidos en las páginas. Si cambia un precio, un horario o el WhatsApp, se cambia ahí y se actualiza todo el sitio.
- **Colores en variables CSS** de `src/styles/global.css` (`--azul`, `--dorado`, `--dorado-texto`, `--marfil`, `--arena`, `--texto`, `--whatsapp`, etc.). No pongas colores sueltos en los componentes.
- Botones: `.boton` más una variante (`--principal` para reservar, `--whatsapp`, `--instagram`, `--borde`). En la portada y en contacto, WhatsApp e Instagram son botones redondos solo con el logo (componente `AccionesContacto.astro`).
- Fondos oscuros: la clase `.oscuro` (header, portada, contacto) adapta títulos, etiquetas y botones al azul.
- Imágenes siempre con `<Image>` de `astro:assets` y un `alt` descriptivo.
- Mantené el sitio liviano: nada de frameworks de JavaScript (React, Vue) ni librerías pesadas para lo que se resuelve con HTML y CSS.
- Accesibilidad: contraste suficiente (el texto sobre el verde de WhatsApp va oscuro, `#0b2e1f`), foco visible y botones de al menos 44 px.

## SEO (no romper)

- Cada página tiene su propio `titulo` y `descripcion` con palabras que busca la gente ("abogada ART La Plata", "jubilación insalubre chofer", etc.).
- `Base.astro` genera los datos estructurados `LegalService` / `LocalBusiness`, y el inicio agrega `FAQPage`. Si cambian horarios o datos de contacto, se actualizan solos desde `sitio.ts`.
- El sitemap lo genera `@astrojs/sitemap`; `public/robots.txt` apunta a `sitemap-index.xml`.
- Si agregás una página nueva, que tenga título, descripción y un solo `<h1>`.

## Decisiones tomadas

- **Paleta "Confianza serena"**, elegida por Yasmin (ver `docs/paleta-de-colores.md` y la página 2 de `propuesta/Propuesta-paletas-landing.pdf`): azul marino `#1b2a41` (header, portada, contacto, pie), dorado champagne `#b08d57` (líneas, bordes, detalles), marfil `#f8f5ef` (fondo general), arena `#e7e1d6` ("Sobre mí"), grafito `#2b2b2b` (texto) y verde WhatsApp `#25d366`.
- El dorado `#b08d57` no se lee como texto chico sobre fondos claros (2.84:1). Sobre marfil, blanco o arena se usa `--dorado-texto` (`#7a5c30`); el dorado original solo sobre azul.
- **"Reservar turno"**: azul con texto blanco sobre fondos claros; con borde dorado sobre fondos azules. El dorado no se usa como fondo fijo de botón, para no competir con WhatsApp.
- **Instagram**: logo con el degradé oficial. En portada y contacto, botón redondo con interior azul noche `#0a101a` y aro dorado (todos los colores del logo quedan ≥3:1); en el menú, solo el ícono con animación al pasar el mouse. **WhatsApp**: círculo verde con el logo blanco.
- **Halo dorado** al pasar el mouse sobre los botones redondos (solo con `@media (hover: hover)`, 0,3 s).
- **WhatsApp flotante**: el círculo verde no cambia; a su izquierda aparece un globo de chat blanco con "Escribime" y tres puntitos verdes que rebotan ("escribiendo..."), con fundido y leve desplazamiento (0,3 s). En computadora aparece al pasar el mouse; en celular se muestra solo una vez por visita (~3 s, guardado en `sessionStorage`). Con movimiento reducido: sin desplazamiento y con los puntitos quietos.
- **Honorarios**: no hay sección de precios en la página principal; los precios se muestran en `/reservar` (y en la tarjeta de cada página de área).

## Pendientes

- Cargar el **CBU** (y alias si hay) en `sitio.cbu` / `sitio.alias`.
- Crear la cuenta de **Cal.com** de Yasmin, los 7 tipos de turno con "Requires confirmation", y pegar cada link en `calLink` (ver README).
- Que Yasmin revise los textos de **"Sobre mí"** y de las páginas de cada área.
- Conectar el repo a **Cloudflare Pages** y apuntar el dominio `estudiomyaguirre.com`.
- Después de publicar: Google Search Console, Bing Webmaster Tools y Perfil de Empresa en Google.
