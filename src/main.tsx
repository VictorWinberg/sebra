import React from 'react';
import { createRoot } from 'react-dom/client';

// project imports
import App from './routes/App';
import './plugins/sentry';
import './plugins/dayjs';
import './api/DummyDB';

// style + assets
import '@/assets/scss/style.scss';

const container = document.getElementById('root');
const root = createRoot(container!);

// ==============================|| REACT DOM RENDER  ||============================== //

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
