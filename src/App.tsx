import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ForecastPage from './pages/ForecastPage';
import AboutPage from './pages/AboutPage';
import ModelInfoPage from './pages/ModelInfoPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/forecast" element={<ForecastPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/model-info" element={<ModelInfoPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;