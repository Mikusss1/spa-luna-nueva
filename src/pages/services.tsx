
// SOLO DATOS TEM
const servicios = [
  { id: 1, nombre: 'Masaje Relajante', descripcion: 'Un alivio suave para tensiones.', duracion: '60 min' },
  { id: 2, nombre: 'Limpieza Facial Profunda', descripcion: 'Restaura el brillo natural de tu piel.', duracion: '45 min' },
  { id: 3, nombre: 'Manicura Spa', descripcion: 'Cuidado completo para manos y pies.', duracion: '30 min' },
];

function Services() {
    return (
        <><header className="hero">
            <div className="container hero-content">
                <span className="subtitle">NUESTROS TRATAMIENTOS</span>
                <h2 className="main-title">Descubre la Experiencia <br /> <i>Luna Nueva</i></h2>
                <p className="hero-description">
                    Experimenta la armonía perfecta entre cuerpo y mente con nuestros
                    tratamientos exclusivos diseñados para tu relajación total.
                </p>
            </div>
        </header><section className="servicios-section">
            

            </section></>

        
    );
}

export default Services;