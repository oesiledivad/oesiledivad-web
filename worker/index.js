// www.oesiledivad.com redirige al dominio principal; el resto lo sirven los archivos estáticos.
// Las rutas inexistentes reciben la página 404 del idioma correspondiente.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.oesiledivad.com') {
      url.hostname = 'oesiledivad.com';
      return Response.redirect(url.toString(), 301);
    }

    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404) return response;

    const english = url.pathname === '/en' || url.pathname.startsWith('/en/');
    const page = await env.ASSETS.fetch(new URL(english ? '/en/404/' : '/404', url));
    return new Response(page.body, { status: 404, headers: page.headers });
  },
};
