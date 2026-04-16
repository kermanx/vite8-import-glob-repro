import { defineConfig, } from 'rolldown';
import { viteImportGlobPlugin as nativeImportGlobPlugin } from 'rolldown/experimental'

export default defineConfig({
  input: 'src/main.ts',
  plugins: [
    nativeImportGlobPlugin()
  ]
});