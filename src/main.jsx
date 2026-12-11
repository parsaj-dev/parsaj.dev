import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { ThemeProvider } from './hooks/use-theme.jsx';

// Fonts are bundled with the site, so no request leaves for a font CDN.
import '@fontsource/press-start-2p/latin-400.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-700.css';

import './styles/base.css';
import './styles/animations.css';
import './styles/controls.css';
import './styles/panel.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <App />
  </ThemeProvider>,
);
