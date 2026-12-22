// =====================================================================
// ENTRY POINT: global styles and route definitions.
//   /          → Home (single page with all the sections)
//   /:slug     → case study of a project (loaded only when needed)
//   /travel    → the whole collection of polaroids
//   /travel/:slug → travel journal of a trip (loaded only when needed)
//   other      → not found page
// =====================================================================
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { RouteError } from './pages/RouteError';
// Title font, hosted on the site (not on Google Fonts): latin characters only
import '@fontsource/zen-dots/latin-400.css';
// Handwritten font for trip titles (polaroids and travel journal)
import '@fontsource/reenie-beanie/latin-400.css';
import './styles/tokens.css';
import './styles/global.css';

const router = createBrowserRouter([
  {
    element: <Layout />,
    // Loading errors (e.g. site updated while the page was open): see RouteError
    errorElement: <RouteError />,
    children: [
      { path: '/', element: <Home /> },
      {
        path: '/:slug',
        // Loaded separately: the case study code does not weigh on the home
        lazy: () => import('./pages/ProjectPage').then((m) => ({ Component: m.ProjectPage })),
      },
      {
        path: '/travel',
        lazy: () => import('./pages/TravelsPage').then((m) => ({ Component: m.TravelsPage })),
      },
      {
        path: '/travel/:slug',
        lazy: () => import('./pages/TravelPage').then((m) => ({ Component: m.TravelPage })),
      },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

// Prerendered pages (scripts/prerender.mjs): the HTML already contains title and metadata.
// They are removed before startup, because React inserts them again and they would be doubled.
document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
