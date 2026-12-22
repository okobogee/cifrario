import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { createHash } from "node:crypto"
import { fileURLToPath } from "node:url"
import { defineConfig, type Plugin } from "vite"
import { viteSingleFile } from "vite-plugin-singlefile"

const contentSecurityPolicy: Plugin = {
  name: "content-security-policy",
  apply: "build",
  enforce: "post",
  generateBundle(_, bundle) {
    const page = bundle["index.html"]
    if (page?.type !== "asset") return
    const html = String(page.source)
    const hashes = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(
      ([, script]) => `'sha256-${createHash("sha256").update(script).digest("base64")}'`,
    )
    const policy = `default-src 'self'; script-src ${hashes.join(" ")}; style-src 'unsafe-inline'; font-src data:; connect-src 'none'`
    page.source = html.replace(
      "<head>",
      `<head><meta http-equiv="Content-Security-Policy" content="${policy}">`,
    )
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile(), contentSecurityPolicy],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
})
