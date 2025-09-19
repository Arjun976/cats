import { useState, useEffect } from 'react';

function Factcard() {
  const [catFact, setCatFact] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCatFact = async () => {
      try {
        const response = await fetch('https://catfact.ninja/fact');
        if (!response.ok) {
          throw new Error('Failed to fetch cat fact');
        }
        const data = await response.json();
        setCatFact(data.fact);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchCatFact();
  }, []);

  if (loading) {
    return <div>Loading cat fact...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="factcard" style={{ border: '1px solid #ccc', padding: '20px', margin: '10px', borderRadius: '5px' }}>
      <h3>Random Cat Fact</h3>
      <p>{catFact}</p>
    </div>
  );
}

export default Factcard;