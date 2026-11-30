import './App.css'
import Header from './components/header'
import Hero from './components/landing-page/hero'

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <section className="min-w-full flex">Hola</section>
      </main>
    </>
  )
}

export default App
