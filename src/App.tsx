import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { QRGenerator } from './components/QRGenerator/QRGenerator';
import { SimpleQRTest } from './components/QRGenerator/SimpleQRTest';

function App() {
  const showDebugTest = new URLSearchParams(window.location.search).has('debug');
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <Header />
        {showDebugTest ? <SimpleQRTest /> : <QRGenerator />}
        <Footer />
      </div>
    </div>
  );
}

export default App;