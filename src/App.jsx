import { useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Productos from './components/Productos';
import Proceso from './components/Proceso';
import PorQueNosotros from './components/PorQueNosotros';
import CTAFinal from './components/CTAFinal';
import Footer from './components/Footer';

export default function App() {
  const productosRef = useRef(null);

  const scrollToProductos = () =>
    productosRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      <Navbar />
      <Hero onScrollToProductos={scrollToProductos} />
      <Productos secRef={productosRef} />
      <Proceso />
      <PorQueNosotros />
      <CTAFinal />
      <Footer />
    </>
  );
}
