function Factcard({ fact }) {
  return (
    <div className="factcard" style={{ border: '1px solid #ccc', padding: '20px', margin: '10px', borderRadius: '5px' }}>
      <h3>Random Cat Fact</h3>
      <p>{fact}</p>
    </div>
  );
}

export default Factcard;