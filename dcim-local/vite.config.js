import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import {fileURLToPath} from 'node:url';
export default defineConfig(({mode})=>({
 plugins:[react({jsxImportSource:'@dcim/i18n'}),{name:'local-i18n-runtime',configResolved(config){config.optimizeDeps.include=(config.optimizeDeps.include||[]).filter(id=>!id.startsWith('@dcim/i18n'));}}],
 optimizeDeps:{exclude:['@dcim/i18n/jsx-runtime','@dcim/i18n/jsx-dev-runtime']},
 resolve:{alias:{'@dcim/i18n':fileURLToPath(new URL('./src/i18n',import.meta.url))}},
 base:mode==='pages'?(process.env.PAGES_BASE||'/WintronDCIM/'):'/',
 server:{host:'127.0.0.1',port:5173,strictPort:true,proxy:{'/api':'http://127.0.0.1:3001'}},
 build:{chunkSizeWarningLimit:1600}
}));
