// Cloudflare Worker for zurvn.ai static assets + canonical apex -> www redirect
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "zurvn.ai") {
      return Response.redirect("https://www.zurvn.ai" + url.pathname + url.search, 308);
    }
    return env.ASSETS.fetch(request);
  },
};
