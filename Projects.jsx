export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Consultation",
      img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa"
    },
    {
      id: 2,
      title: "Design",
      img: "https://images.unsplash.com/photo-1501183638710-841dd1904471"
    },
    {
      id: 3,
      title: "Marketing & Design",
      img: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae"
    },
    {
      id: 4,
      title: "Consultation & Marketing",
      img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      id: 5,
      title: "Consultation",
      img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
    }
  ];

  return (
    <section className="section">
      <h2>Our Projects</h2>

      <div className="grid">
        {projects.map(p => (
          <div className="project-card" key={p.id}>
            <img src={p.img} />
            <h4>{p.title}</h4>
            <p>Project Name, Location</p>
            <button className="orange-btn">READ MORE</button>
          </div>
        ))}
      </div>
    </section>
  );
}
