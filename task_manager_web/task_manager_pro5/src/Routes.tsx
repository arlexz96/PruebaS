import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import TaskIndexPage from './pages/task-index';
import TaskDetailsPage from './pages/task-details';
import StateManagement from './pages/state-management';
import CreateTask from './pages/create-task';

const Routes: React.FC = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <RouterRoutes>
          {/* Define your routes here */}
        <Route path="/" element={<TaskIndexPage />} />
        <Route path="/task-index" element={<TaskIndexPage />} />
        <Route path="/task-details" element={<TaskDetailsPage />} />
        <Route path="/state-management" element={<StateManagement />} />
        <Route path="/create-task" element={<CreateTask />} />
        <Route path="*" element={<NotFound />} />
        </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
