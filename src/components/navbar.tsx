import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';  
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <nav style={{ 
      backgroundColor: 'var(--rosa-principal)', 
      width: '100%', 
      padding: '1rem 5%', 
      borderBottom: '1px solid #eee',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* LOGO */}
        <h1 style={{ 
          color: 'var(--rosa-principal)', 
          fontSize: '1.6rem', 
          fontWeight: 'bold',
          letterSpacing: '1px'
        }}>
          LUNA NUEVA
        </h1>
        
        {/* ENLACES PARA IR A LAS DEMAS PAGINAS */}
        {/* DESKTOP */}
        <div style={{ 
          display: 'none',
          gap: '30px', 
          alignItems: 'center',
          fontFamily: 'var(--fuente-textos)',
          fontSize: '0.9rem',
          color: '#333'
        }} className="nav-links">
         <Link to="/"><span>Inicio</span></Link>
          <Link to="/services"><span>Servicios</span></Link>
          <Link to="/about"><span>Sobre Nosotros</span></Link>
          <Link to="/book"><span>Reservar</span></Link>
          <button className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.8rem' }}>
            Iniciar Sesión
          </button>
        </div>

        {/* BOTÓN MENÚ MÓVIL */}
          <div className="menu-icon" onClick={() => setMenuAbierto(!menuAbierto)} style={{ cursor: 'pointer', zIndex: 1001 }}>
          {menuAbierto ? <X size={28} color="var(--rosa-mas)" /> : <Menu size={28} color="var(--rosa-mas)" />}
        </div>
      </div>

      {/* ANIMACION DEL BOTON */}
      <AnimatePresence>
        {menuAbierto && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              width: '100%',
              backgroundColor: 'white',
              padding: '2rem',
              boxShadow: '0 10px 15px rgba(0,0,0,0.05)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              textAlign: 'center'
            }}
          >
            <Link to="/" onClick={() => setMenuAbierto(false)} className="nav-item-mobile">Inicio</Link>
            <Link to="/services" onClick={() => setMenuAbierto(false)} className="nav-item-mobile">Servicios</Link>
            <Link to="/reservar" onClick={() => setMenuAbierto(false)} className="nav-item-mobile">Reservar Cita</Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PARA LA RESPONISVIDAD JIJI */}
      <style>{`
      .nav-item { text-decoration: none; color: var(--texto-suave); font-weight: 100; font-size: 0.2rem; }
        .nav-item:hover { color: var(--rosa-principal); }
        .nav-item-mobile { text-decoration: none; color: var(--rosa-mas); font-size: 1.0rem; font-weight: 500; }

        @media (min-width: 768px) {
          .nav-links-desktop { display: flex !important; }
          .menu-icon { display: none !important; }
        }
        @media (min-width: 768px) {
          .nav-links { display: flex !important; }
          .menu-icon { display: none !important; }
        }
       
      `}</style>
    </nav>
  );
};

export default Navbar;