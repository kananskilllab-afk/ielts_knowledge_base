import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import App from './ielts_knowledge_base (3).jsx';

const html = renderToStaticMarkup(<App />);
console.log(html);
