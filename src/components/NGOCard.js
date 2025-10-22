export default function NGOCard({ ngo }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '12px',
      width: '250px',
      margin: '10px',
      padding: '15px',
      textAlign: 'left',
      backgroundColor: '#f9f9f9'
    }}>
      <h3>{ngo.name}</h3>
      <p><b>Category:</b> {ngo.category}</p>
      <p>{ngo.description}</p>
      <p><b>Contact:</b> {ngo.contact}</p>
      <a href={ngo.donationLink} target="_blank" rel="noreferrer">💰 Donate Here</a>
    </div>
  );
}
