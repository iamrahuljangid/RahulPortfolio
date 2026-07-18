import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Component, Suspense, lazy } from 'react';
import './index.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ChatWidget from './components/ChatWidget';
import { DataProvider } from './context/DataProvider';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Skills = lazy(() => import('./pages/Skills'));
const Projects = lazy(() => import('./pages/Projects'));
const Experience = lazy(() => import('./pages/Experience'));
const Certification = lazy(() => import('./pages/Certification'));
const Notes = lazy(() => import('./pages/Notes'));
const Contact = lazy(() => import('./pages/Contact'));

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  componentDidCatch(error, info) { console.error('UI Crash:', error, info); }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0b1120] flex items-center justify-center p-4">
          <div className="bg-[#1e293b] border border-red-500 rounded-xl p-8 max-w-lg w-full text-center shadow-2xl">
            <h2 className="text-red-400 text-2xl font-bold mb-4">Component Crash Detected</h2>
            <p className="text-slate-300 font-mono text-sm mb-6">{this.state.error?.message}</p>
            <button onClick={() => window.location.reload()} className="px-6 py-2 bg-[#2563eb] text-white rounded-lg hover:bg-[#1d4ed8]">Reload System</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const loadingFallback = (
    <div className="min-h-screen bg-[#0b1120] flex justify-center items-center">
      <div className="w-16 h-16 border-4 border-slate-700 border-t-[#38bdf8] rounded-full animate-spin"></div>
    </div>
  );

  return (
    <DataProvider>
      <BrowserRouter>
        <CustomCursor />
        <div className="min-h-screen flex flex-col font-sans bg-[#0b1120] text-slate-300">
          {/* Navbar renders instantly */}
          <Navbar />

          <main role="main" className="flex-grow pt-20 relative z-10">
            <ErrorBoundary>
              <Suspense fallback={loadingFallback}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/skills" element={<Skills />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/experience" element={<Experience />} />
                  <Route path="/certification" element={<Certification />} />
                  <Route path="/notes" element={<Notes />} />
                  <Route path="/contact" element={<Contact />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </main>

          {/* Footer renders instantly at the bottom */}
          <Footer />

          <ChatWidget />
        </div>
      </BrowserRouter>
    </DataProvider>
  );
}

export default App;