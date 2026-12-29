import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { HASH, parse } from './router';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/pages.css';
import './styles/glass.css';
import './styles/book.css';

const root = document.getElementById('root')!;
const { route, lang } = parse(HASH ? location.hash : location.pathname);
const app = <StrictMode><App initial={route} lang={lang} /></StrictMode>;
if (root.firstElementChild) hydrateRoot(root, app); else createRoot(root).render(app);
