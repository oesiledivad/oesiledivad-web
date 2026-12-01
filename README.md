# oesiledivad.com

Página personal de Eliseo Zuñiga Obando, hecha con Astro y salida estática.

## Ver localmente

Desde la carpeta del repo:

```sh
npm ci
npm run dev
```

Abrir http://127.0.0.1:4173. Detener con Ctrl+C.

En Windows, detener el servidor antes de ejecutar `npm ci` de nuevo: puede mantener archivos nativos de `node_modules` en uso y causar un error `EPERM` al reinstalar.

Para generar y revisar la versión de producción:

```sh
npm run build
npm run preview
```

Astro genera el sitio en `dist/`. La página no necesita JavaScript en el navegador.

## Publicar en Cloudflare Workers

El workflow `.github/workflows/deploy.yml` compila el sitio en cada push a `main` y lo despliega como Worker de solo contenido estático (`oesiledivad-web`), según `wrangler.jsonc`. En los pull requests solo compila. También se puede lanzar a mano desde la pestaña **Actions**.

El primer despliegue conecta `oesiledivad.com` al Worker como dominio personalizado y crea el registro DNS. Si ya existe un registro para ese nombre, Cloudflare rechaza el despliegue: hay que revisarlo y borrarlo desde el panel antes de reintentar.

Secretos necesarios en **Settings > Secrets and variables > Actions** del repositorio:

| Secreto | Valor |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Token creado con la plantilla **Edit Cloudflare Workers**, limitado a la cuenta y a la zona `oesiledivad.com` |
| `CLOUDFLARE_ACCOUNT_ID` | ID de la cuenta, visible en la página de inicio de Workers & Pages |

Para desplegar desde la máquina local (pide iniciar sesión en Cloudflare la primera vez):

```sh
npm run build
npm run deploy
```

Documentación oficial: [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/), [dominios personalizados](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) y [GitHub Actions](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/).

## Editar

- `src/components/ProfilePage.astro`: contenido en español e inglés, enlaces y metadatos.
- `src/components/SocialIcon.astro`: iconos SVG de los perfiles.
- `src/pages/index.astro` y `src/pages/en/index.astro`: rutas en español e inglés.
- `src/styles/global.css`: colores, tipografía y diseño adaptable.
- `public/robots.txt` y `public/sitemap.xml`: información para buscadores.
- `astro.config.mjs`: dominio y salida estática.
- `wrangler.jsonc`: nombre del Worker, carpeta publicada y dominio.

El progreso académico es texto manual: actualizarlo conforme avance la carrera.

## Estado

Código en `oesiledivad/oesiledivad-web`. El despliegue automático necesita los dos secretos de Cloudflare indicados arriba.
