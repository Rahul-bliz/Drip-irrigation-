import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const canonicalUrl = window.location.origin + window.location.pathname;
const canonicalLink = document.createElement('link');
canonicalLink.rel = 'canonical';
canonicalLink.href = canonicalUrl;
document.head.appendChild(canonicalLink);

const ogUrlMeta = document.createElement('meta');
ogUrlMeta.setAttribute('property', 'og:url');
ogUrlMeta.content = canonicalUrl;
document.head.appendChild(ogUrlMeta);

createRoot(document.getElementById('root')!).render(<App />);
