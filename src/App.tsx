import './App.css'
import Header from './components/header'
import Hero from './components/landing-page/hero'

import Collab1 from './assets/images/landing-page/collaborators/regiomontacos.png'

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <section className="min-w-full flex justify-center items-center">
          
          <div className ="Collaborators-carousel">
            <div className="Collaborators-group">
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
            </div>

            <div aria-hidden className="Collaborators-group">
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
              <img src={Collab1} alt="Regiomontacos" className="Collaborators-item"></img>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
