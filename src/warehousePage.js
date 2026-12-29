import React from 'react';
import ReactDOM from 'react-dom/client';
import ProjectLog from './ProjectLog';
import { warehouseLog } from './projectLogs';
import './index.css';
import './project-log.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ProjectLog log={warehouseLog} />
  </React.StrictMode>
);
