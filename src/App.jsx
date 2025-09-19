import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import './App.css';
import Header from './component/Header.jsx';
import Footer from './component/Footer.jsx';
import Home from './pages/Home.jsx';
import Factcard from './component/Factcard.jsx';
import Factbutton from './component/Factbutton.jsx';
import Pnf from './pages/Pnf.jsx';

function App() {
  const [facts, setFacts] = useState([]);

  const addFact = async () => {
    try {
      const response = await fetch('https://catfact.ninja/fact');
      if (!response.ok) {
        throw new Error('Failed to fetch cat fact');
      }
      const data = await response.json();
      setFacts([...facts, data.fact]);
    } catch (err) {
      console.error('Error fetching fact:', err);
    }
  };

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Home />
              {facts.map((fact, index) => (
                <Factcard key={index} fact={fact} />
              ))}
              <Factbutton addFact={addFact} />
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