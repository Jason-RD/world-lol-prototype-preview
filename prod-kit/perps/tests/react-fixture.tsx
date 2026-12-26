import { createRoot } from 'react-dom/client';
import { PerpTokens } from '../frontend/Perps.tsx';
createRoot(document.getElementById('app')!).render(<PerpTokens symbol="iBEAR" theme="dark" />);
