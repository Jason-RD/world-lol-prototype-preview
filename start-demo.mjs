// One origin for the storefront, the paper book and its WebSocket.
import {fileURLToPath} from 'node:url';
process.env.WL_STORE = fileURLToPath(new URL('./store/',import.meta.url));
await import('./prod-kit/perps/backend/demo.mjs');
