// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { lazy } from 'react';
import { Navigate, createBrowserRouter } from 'react-router';
import Loadable from 'src/layouts/full/shared/loadable/Loadable';

/* ***Layouts**** */
const FullLayout = Loadable(lazy(() => import('../layouts/full/FullLayout')));
const BlankLayout = Loadable(lazy(() => import('../layouts/blank/BlankLayout')));

// Dashboard
const Dashboard = Loadable(lazy(() => import('../views/dashboards/Dashboard')));

// AI-Rewrite Pro — Workspace
const UnifiedCanvas = Loadable(lazy(() => import('../views/canvas/UnifiedCanvas')));

// AI-Rewrite Pro — Core Tools
const Paraphraser = Loadable(lazy(() => import('../views/paraphraser/Paraphraser')));
const GrammarFlow = Loadable(lazy(() => import('../views/grammar/GrammarFlow')));
const AIHumanizer = Loadable(lazy(() => import('../views/humanizer/AIHumanizer')));
const Summarizer = Loadable(lazy(() => import('../views/summarizer/Summarizer')));

// AI-Rewrite Pro — Storage & Config
const MyDocuments = Loadable(lazy(() => import('../views/documents/MyDocuments')));
const Settings = Loadable(lazy(() => import('../views/settings/Settings')));

// authentication
const Login = Loadable(lazy(() => import('../views/auth/login/Login')));
const Register = Loadable(lazy(() => import('../views/auth/register/Register')));
const Error = Loadable(lazy(() => import('../views/auth/error/Error')));

const Router = [
  {
    path: '/',
    element: <FullLayout />,
    children: [
      { path: '/', exact: true, element: <Dashboard /> },
      { path: '/canvas', exact: true, element: <UnifiedCanvas /> },
      { path: '/paraphraser', exact: true, element: <Paraphraser /> },
      { path: '/grammar-flow', exact: true, element: <GrammarFlow /> },
      { path: '/humanizer', exact: true, element: <AIHumanizer /> },
      { path: '/summarizer', exact: true, element: <Summarizer /> },
      { path: '/documents', exact: true, element: <MyDocuments /> },
      { path: '/settings', exact: true, element: <Settings /> },
      { path: '*', element: <Navigate to="/auth/404" /> },
    ],
  },
  {
    path: '/',
    element: <BlankLayout />,
    children: [
      { path: '/auth/login', element: <Login /> },
      { path: '/auth/register', element: <Register /> },
      { path: '404', element: <Error /> },
      { path: '/auth/404', element: <Error /> },
      { path: '*', element: <Navigate to="/auth/404" /> },
    ],
  },
];

const router = createBrowserRouter(Router, { basename: '/MatDash' });
export default router;
