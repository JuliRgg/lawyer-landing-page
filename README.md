# estudiomyaguirre.com

Sitio de la abogada M. Yasmin Aguirre, hecho con [Astro](https://astro.build) (sitio estático, sin servidor).

## Comandos

```bash
npm install      # instalar dependencias
npm run dev      # ver el sitio en http://localhost:4321 mientras se edita
npm run build    # generar el sitio final en dist/
```

## Dónde se cambia cada cosa

Casi todo el contenido está en `src/data/sitio.ts`:

- Datos de contacto, matrícula, WhatsApp e Instagram.
- **CBU y alias** (`cbu`, `alias`): se muestran en la página de reservas.
- Áreas de práctica, horarios, precios, política de cancelación y preguntas frecuentes.
- **Links de Cal.com** (`calLink` de cada turno): mientras estén vacíos, la reserva se hace por WhatsApp con un mensaje armado.

Las fotos están en `src/assets/`. Astro las convierte a WebP en distintos tamaños al compilar.

## Reservas con Cal.com

1. Yasmin crea una cuenta gratis en cal.com con su Google y conecta su Google Calendar.
2. Crear un tipo de turno por cada entrada de `turnos` en `src/data/sitio.ts` (7 en total), de 60 minutos.
3. En cada uno, activar **Requires confirmation** (Yasmin aprueba todas las reservas) y agregar las preguntas: nombre, WhatsApp, email y breve descripción del caso.
4. Copiar el link de cada tipo (por ejemplo `yasmin-aguirre/salud-informe`) al campo `calLink` correspondiente.

## Publicación en Cloudflare Pages

1. En Cloudflare: Workers & Pages → Create → Pages → conectar este repositorio de GitHub.
2. Framework preset: **Astro**. Build command: `npm run build`. Output: `dist`.
3. En Custom domains, agregar `estudiomyaguirre.com` y `www.estudiomyaguirre.com`.
4. Cada cambio que se sube a `main` se publica solo.

## Después de publicar (SEO)

- Registrar el sitio en Google Search Console y Bing Webmaster Tools, y enviar `https://estudiomyaguirre.com/sitemap-index.xml`.
- Crear el Perfil de Empresa en Google con la zona de atención y el link al sitio.
