import { useEffect, useState, type ReactNode } from 'react';
import { Undo2 } from 'lucide-react';
import '../../App.css'
import './landing.css'

import HeroI1 from '../../assets/images/landing-page/hero-carousel/louis-hansel-wVoP_Q2Bg_A-unsplash.webp'
import HeroI2 from '../../assets/images/landing-page/hero-carousel/imin-technology-p7UtCeog33Q-unsplash.webp'
import HeroI3 from '../../assets/images/landing-page/hero-carousel/caroline-hernandez-3-CbMmMiNYQ-unsplash.webp'

type HeroSlide = {
  image: string;
  heading: ReactNode;
  content?: ReactNode;
};

const Heading1 = (
  <>
    An <span className="tracking-normal">OPTIMIZED</span> <br></br> service for you, <br></br> and your <br></br> customers.
  </>
);

const Heading2 = (
  <>
    A <span className="tracking-normal">MODERN</span> <br></br> approach to <br></br> your business.
  </>
);
const Heading3 = (
  <>
    Just focus <br></br> on what matters.
  </>
);
const Content1 = (
  <>
    We provide a wide range of services to help you achieve your business goals. Our team of experts will work with you to create a customized solution that meets your needs.
  </>
);

const slides: HeroSlide[] = [
  { image: HeroI1, heading: Heading3, content: Content1 },
  { image: HeroI2, heading: Heading3, content: Content1 },
  { image: HeroI3, heading: Heading3, content: Content1 },
];
const slideDuration = 6000;

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setCurrentSlide((slide) => (slide + 1) % slides.length);
    }, slideDuration);

    return () => window.clearTimeout(timeout);
  }, [currentSlide]);

  return (
    <section className="Landing-hero">
      {slides.map((slide, index) => {
        const isCurrent = index === currentSlide;
        const isLoaded = loadedImages.has(slide.image);

        return (
          <div key={slide.image}>
            <img
              src={slide.image}
              alt="Hero Content"
              className={`Hero-image transition-[opacity,filter] duration-300 ease-out ${
                isCurrent && isLoaded ? 'opacity-100 [--hero-blur:0px]' : 'opacity-0 [--hero-blur:8px]'
              }`}
              onLoad={() => {
                setLoadedImages((loaded) => new Set(loaded).add(slide.image));
              }}
            />
            {isCurrent && !isLoaded && <div className="hero-skeleton" aria-hidden="true" />}
          </div>
        );
      })}

      <div className="flex flex-col gap-4 md:gap-6 justify-center items-start w-full px-8 py-16 pl-8 md:pl-16 lg:pl-32">
        <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-bold font-dm-sans leading-10 md:leading-14 lg:leading-18 tracking-tighter justify-start">
          {slides[currentSlide].heading}
        </h1>
        {slides[currentSlide].content && (
          <div className="font-inter text-sm md:text-md lg:text-lg max-w-md lg:max-w-xl text-white">{slides[currentSlide].content}</div>
        )}
        <button className="invisible-button px-4 -mt-3">
            Begin
            <Undo2 className="text-white rotate-180 size-6 translate-0.5" />
        </button>
      </div>

      <div className="carousel-ports" role="group" aria-label="Carousel navigation">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            className={`carousel-port${index === currentSlide ? ' current' : ''}`}
            aria-label={`Go to slide ${index + 1}`}
            aria-pressed={index === currentSlide}
            onClick={() => setCurrentSlide(index)}
          >
            {index === currentSlide && <span className="carousel-progress" />}
          </button>
        ))}
      </div>
    </section>
  );
}

export default Hero;