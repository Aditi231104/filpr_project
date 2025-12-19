export default function Clients() {
  const clients = [
    { name: "Rowhan Smith", role: "CEO, Foreclosure" },
    { name: "Shipra Kayak", role: "Brand Designer" },
    { name: "John Lepore", role: "CEO, Foreclosure" },
    { name: "Marry Freeman", role: "Marketing Manager" },
    { name: "Lucy", role: "Sales Rep at Alibaba" }
  ];

  return (
    <section className="section">
      <h2>Happy Clients</h2>

      <div className="grid">
        {clients.map((c, i) => (
          <div className="client-card" key={i}>
            <img
              src={`https://randomuser.me/api/portraits/women/${i + 30}.jpg`}
            />
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt.
            </p>
            <h4>{c.name}</h4>
            <small>{c.role}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
