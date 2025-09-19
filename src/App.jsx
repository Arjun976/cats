import { Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './component/Header.jsx';
import Footer from './component/Footer.jsx';
import Home from './pages/Home.jsx';
import Factcard from './component/Factcard.jsx';
import Factbutton from './component/Factbutton.jsx';
import Pnf from './pages/Pnf.jsx';

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Home />
              <Factcard />
              <Factbutton />
              <Footer />
            </>
          }
        />
        <Route path="*" element={<Pnf />} />
      </Routes>
    </>
  );
}

export default App;