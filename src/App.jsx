

import 'bootstrap/dist/css/bootstrap.min.css';
import CafeNavbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {

  return (
    <>
      <h1>cafe project for Bibble ans Shop</h1>
      <CafeNavbar />
      <Home />
      <About />
      <Menu />
      <Gallery />
      <Contact />
      <Footer />
      
    </>
  )
}

export default App
