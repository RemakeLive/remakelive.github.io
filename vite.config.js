import { defineConfig } from 'vite'
import vize from '@vizejs/vite-plugin'
import { windrust } from '@windrust/vite'

export default defineConfig({
  publicDir: 'static', // Pages assembles the legacy archive in public/ after the build.
  plugins: [vize(), windrust({ include: [/\/src\/.*\.vue$/] })],
})
