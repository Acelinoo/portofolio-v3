import React, { lazy, Suspense, useEffect } from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import Home from "./assets/pages/index";
import CurveTransition from "./assets/components/animations/CurveTransition";
import { TransitionProvider } from "./assets/components/animations/TransitionContext";
import { ThemeProvider } from './assets/components/theme/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { ProjectsProvider } from './context/ProjectsContext';
import SmoothScroll from "./assets/components/scroll/SmoothScroll";

const loadWorksPage = () => import("./assets/pages/WorksPage");
const loadProjectDetail = () => import("./assets/pages/ProjectDetail");

const WorksPage = lazy(loadWorksPage);
const ProjectDetail = lazy(loadProjectDetail);
const AdminPage = import.meta.env.DEV
  ? lazy(() => import("./assets/pages/AdminPage"))
  : null;
const NotFound = lazy(() => import("./assets/pages/NotFound"));

const Layout = () => {
  // Preload secondary route chunks during browser idle time so page transitions never stall on Suspense
  useEffect(() => {
    const preload = () => {
      loadWorksPage().catch(() => {});
      loadProjectDetail().catch(() => {});
    };

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preload, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(preload, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SmoothScroll>
      <TransitionProvider>
        <CurveTransition />
        <Suspense fallback={<div className="min-h-screen bg-white dark:bg-black" />}>
          <Outlet />
        </Suspense>
      </TransitionProvider>
    </SmoothScroll>
  );
};

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/works', element: <WorksPage /> },
      { path: '/works/:slug', element: <ProjectDetail /> },
      ...(import.meta.env.DEV && AdminPage ? [{ path: '/admin', element: <AdminPage /> }] : []),
      { path: '*', element: <NotFound /> },
    ],
  },
]);

const App = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ProjectsProvider>
          <RouterProvider router={router} />
        </ProjectsProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
