import { Link } from 'react-router-dom';


// SOLO DATOS TEM
const servicios = [
  { id: 1, nombre: 'Masaje Relajante', descripcion: 'Un alivio suave para tensiones.', duracion: '60 min' },
  { id: 2, nombre: 'Limpieza Facial Profunda', descripcion: 'Restaura el brillo natural de tu piel.', duracion: '45 min' },
  { id: 3, nombre: 'Manicura Spa', descripcion: 'Cuidado completo para manos y pies.', duracion: '30 min' },
];

function App() {
  return (
    <div>      
      {/* HERO ES EL PEDAZO QUE DA LA BIENVENIDA */}
      <header className="hero">
        <div className="container hero-content">
          <span className="subtitle">BIENVENIDO A LUNA NUEVA</span>
          <h2 className="main-title">Tu Refugio de <br /> <i>Paz y Bienestar</i></h2>
          <p className="hero-description">
            Experimenta la armonía perfecta entre cuerpo y mente con nuestros 
            tratamientos exclusivos diseñados para tu relajación total.
          </p>
          <div className="hero-btns">

            <Link to="/reservar" className="btn btn-primary">Reservar Ahora →</Link>
            <Link to="/services" className="btn btn-secondary">Ver Servicios</Link>
          </div>
        </div>
      </header>

      {/* RESUMEN DE LOS SERVICIOS TARJETAS */}
      <section className="servicios-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="subtitle">NUESTROS TRATAMIENTOS</span>
              <h2>Descubre la Experiencia <br /> <i>Luna Nueva</i></h2>
            </div>
            <Link to="/services" className="view-all">Ver todos los servicios →</Link>
          </div>

          <div className="services-grid">
            {servicios.map((servicio) => (
              <div key={servicio.id} className="service-card">
                {/*<p className="service-category">Masajes</p> {/* Nombres de la categorias */}
                <h3>{servicio.nombre}</h3>
                <p className="service-desc">{servicio.descripcion}</p>
                <div className="service-footer">
                  <span className="time">{servicio.duracion}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

export default App;