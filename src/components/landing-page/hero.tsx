import '../../App.css'
import './landing.css'

import HeroI1 from '../../assets/images/landing-page/hero-carousel/louis-hansel-wVoP_Q2Bg_A-unsplash.jpg'
import HeroI2 from '../../assets/images/landing-page/hero-carousel/imin-technology-p7UtCeog33Q-unsplash.jpg'
import HeroI3 from '../../assets/images/landing-page/hero-carousel/patrick-tomasso-S_1iP_EO_Cg-unsplash.jpg'

function Hero() {
  return (
    <section className="Landing-hero">
        <img src={HeroI1} alt="Hero Content" className="Hero-image"></img>
        <h1 className="text-8xl text-white font-bold font-dm-sans leading-21 tracking-tighter justify-start pl-16">
          An <span className="tracking-normal">OPTIMIZED</span> <br></br> service for you, <br></br> and your <br></br> customers.
        </h1>
        <div className="flex flex-row gap-4 justify-center align-center min-w-full">
          <button className="carousel-port current"></button>
          <button className="carousel-port"></button>
          <button className="carousel-port"></button>
        </div>
        
    </section>
  );
}

export default Hero;