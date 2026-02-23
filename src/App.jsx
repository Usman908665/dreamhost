import { useState } from 'react'
import Header from './components/header/header.jsx';
import Hero from './components/hero/hero.jsx';
import About from './components/about/about.jsx';
import Services from './components/services/services.jsx';
import Contact from './components/contact/contact.jsx';
import Footer from './components/footer/footer.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Header />
      <Hero />
      <About />
      <Services />
      <Contact />
      <Footer />
    </div>
  )
}

export default App;