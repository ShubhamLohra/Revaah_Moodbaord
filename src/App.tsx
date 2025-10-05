import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SelectedImagesProvider } from './context/SelectedImagesContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DecorationBrowsePage from './pages/DecorationBrowsePage';
import TestPage from './pages/TestPage';
import PDFTestPage from './pages/PDFTestPage';

const App: React.FC = () => {
  return (
    <Router>
      <SelectedImagesProvider>
        <div className="flex flex-col min-h-screen bg-gray-50">
          <Header />
          <main className="flex-grow container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/test" element={<TestPage />} />
              <Route path="/pdf-test" element={<PDFTestPage />} />
              <Route path="/decorations" element={<DecorationBrowsePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </SelectedImagesProvider>
    </Router>
  );
};

export default App;