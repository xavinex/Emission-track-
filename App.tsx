
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppState } from './state/store';
import { Layout } from './components/Layout';
import { Login } from './views/Login';
import { Dashboard } from './views/Dashboard';
import { DataUpload } from './views/DataUpload';
import { InventoryRuns } from './views/InventoryRuns';
import { Review } from './views/Review';
import { MasterData } from './views/MasterData';
import { GISExplorer } from './views/GISExplorer';
import { Reports } from './views/Reports';

const AppRoutes = () => {
  const { currentUser } = useAppState();

  if (!currentUser) {
    return <Login />;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/upload" element={<DataUpload />} />
        <Route path="/review" element={<Review />} />
        <Route path="/runs" element={<InventoryRuns />} />
        <Route path="/master-data" element={<MasterData />} />
        <Route path="/gis" element={<GISExplorer />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Layout>
  );
};

const App = () => {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
};

export default App;
