import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import DashboardPage from '../../../src/pages/DashboardPage.jsx';
import '../../../src/styles.css';
createRoot(document.getElementById('root')).render(<BrowserRouter><DashboardPage section="workouts" /></BrowserRouter>);
