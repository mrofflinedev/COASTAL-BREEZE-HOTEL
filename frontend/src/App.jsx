export default function App() {
  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundImage: "url('/images/hotel_overview.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div style={{ background: 'rgba(10,25,49,0.65)', padding: 40, borderRadius: 16 }}>
        <h1 style={{ color: 'white', fontSize: 48, margin: 0 }}>Coastal Breeze Hotel</h1>
        <p style={{ color: '#FAF6EF', fontSize: 18 }}>WELCOME TO THE COASTAL BREEZE HOTEL WHERE HOSPITALITY IS OUR RESPONSIBILTY</p>
      </div>
    </div>
  )
}