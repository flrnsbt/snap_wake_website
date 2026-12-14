import { readFileSync } from 'node:fs'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const { VITE_DEMO_APP_URL: demoUrl } = loadEnv(mode, process.cwd(), 'VITE_')
  const demoOrigin = demoUrl ? new URL(demoUrl).origin : "'none'"
  const headersFile = readFileSync(new URL('./public/_headers', import.meta.url), 'utf8')
    .replace("frame-src 'none'", `frame-src ${demoOrigin}`)
  const securityHeaders = Object.fromEntries(
    headersFile.trimEnd().split('\n').slice(1).map((line) => {
      const separator = line.indexOf(':')
      return [line.slice(0, separator).trim(), line.slice(separator + 1).trim()]
    }),
  )

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'snapwake-headers',
        apply: 'build',
        generateBundle() {
          this.emitFile({ type: 'asset', fileName: '_headers', source: headersFile })
        },
      },
    ],
    server: { headers: securityHeaders },
    preview: { headers: securityHeaders },
  }
})
