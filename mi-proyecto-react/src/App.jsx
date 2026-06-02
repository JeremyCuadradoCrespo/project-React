import Header from './components/Header';
import Hero from './components/Hero';
import Formulario from './components/Formulario';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ margin: 0, padding: 0 }}>
      <Header />
      <main>
        <Hero />
        <Formulario />
      </main>
      <Footer />
    </div>
  );
}

export default App;