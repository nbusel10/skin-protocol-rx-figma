import { handleProtocolEmailRequest } from "./handler.js"
import { handleSpaPartnershipRequest } from "./spa-handler.js"

export default {
  /**
   * @param {Request} request
   * @param {Record<string, string>} env
   */
  async fetch(request, env) {
    const pathname = new URL(request.url).pathname.replace(/\/$/, "") || "/"

    if (pathname.endsWith("/spa-partnership") || pathname === "/spa-partnership") {
      return handleSpaPartnershipRequest(request, env)
    }

    return handleProtocolEmailRequest(request, env)
  },
}
