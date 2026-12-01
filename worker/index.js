// www.oesiledivad.com redirige al dominio principal; el resto lo sirven los archivos estáticos.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.oesiledivad.com') {
      url.hostname = 'oesiledivad.com';
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
