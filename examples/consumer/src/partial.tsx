import { createRoot } from 'react-dom/client';
import '@eduarda.camilo/design-system/base.css';
import '@eduarda.camilo/design-system/button/styles.css';
import '@eduarda.camilo/design-system/modal/styles.css';
import '@eduarda.camilo/design-system/rich-text-editor/styles.css';
import { App } from './App';
import './page.css';
createRoot(document.getElementById('root')!).render(<App />);
