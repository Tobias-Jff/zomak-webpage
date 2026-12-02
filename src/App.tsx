import './App.css'
import Header from './components/header'
import Hero from './components/landing-page/hero'
import Collaborators from './components/landing-page/collaborators'

import Collab1 from './assets/images/landing-page/collaborators/regiomontacos.png'

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Collaborators />
      </main>
    </>
  )
}

export default App
