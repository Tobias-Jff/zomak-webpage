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
        <section className="min-w-full flex flex-col justify-center items-center pt-10">
          
          <h3 className="font-inter font-semibold text-text dark:text-white">Our collaborators</h3>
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
