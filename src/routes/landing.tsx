import '../App.css'
import Header from '../components/header'
import Hero from '../components/landing-page/hero'
import Collaborators from '../components/landing-page/collaborators'

function Landing() {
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

export default Landing