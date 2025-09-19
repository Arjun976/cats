function Factbutton({ addFact }) {
  return (
    <button
      onClick={addFact}
      style={{
        padding: '20px 20px',
        margin: '10px',
        backgroundColor: '#ff0000ff',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
      }}
    >
      Add New Cat Fact
    </button>
  );
}

export default Factbutton;