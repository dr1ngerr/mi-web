# andreibenedec.com

Web profesional de [Andrei Benedec](https://www.andreibenedec.com): páginas web, automatización con IA y software a medida para empresas de La Rioja y toda España.

Está en español, inglés y rumano, y hecha con Next.js 16, React 19, TypeScript y Tailwind CSS 4.

## Qué incluye

- Portada, páginas de servicio, caso real y páginas legales.
- Tres webs de ejemplo navegables en `/demos` (bodega, fisioterapia y reformas). Son negocios ficticios, etiquetados como tales y fuera de Google.
- Calculadora del coste de una tarea manual, que lleva sus datos al formulario.
- Formulario que guarda cada solicitud en Supabase y avisa por email, con panel privado para gestionarlas.
- SEO por idioma, datos estructurados, sitemap y `llms.txt`.

## Desarrollo

```bash
npm ci
npm run dev
```

Abre <http://localhost:3000>. Antes de subir cambios:

```bash
npm test
npx tsc --noEmit
npm run lint
npx next build
```

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| Precios | `src/lib/pricing.ts` |
| Contacto, redes y datos legales | `src/content/site.ts` |
| Textos de la portada en los tres idiomas | `src/lib/i18n/dictionaries.ts` |
| Páginas de servicio | `src/content/services.ts` |
| Preguntas y calculadora de esas páginas | `src/content/servicePages.ts` |
| Webs de ejemplo | `src/content/demos.ts` y `src/components/demos/` |
| Caso real | `src/lib/i18n/projects.ts` |

## Variables de entorno

| Variable | Para qué |
| --- | --- |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Guardar las solicitudes (obligatorias para el formulario) |
| `SOLICITUDES_ADMIN_EMAIL` | Email con acceso al panel `/solicitudes` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Envío de avisos por email |
| `CONTACT_TO` | Destinatario de los avisos, si es distinto de `SMTP_USER` |
