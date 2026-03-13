import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar';
import './App.css'
import Services from './pages/services';
import Home from './pages/home';


function App() {
  {/* AQUI SE AGREGA TDAS LAS PAGINAS QUE PCUPAS PARA QUE ESTEN EN UNA SOLA */}
  return (
    <Router>
      <Navbar />
      <main style={{ minHeight: '80vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
           <Route path="/services" element={<Services />} />
          
        </Routes>
      </main>
    
    </Router>
  );
}



export default App;