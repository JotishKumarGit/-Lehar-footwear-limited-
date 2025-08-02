import React from 'react';
import About from './About';
import Slider from './Slider';
import Product from './Product';
import Service from './Service';
import Testimonial from './Testimonial';
import Faq from './Faq';
import NewsLetter from './NewsLetter';
import Contact from './Contact';

function Home() {
  return (
   <>
   <Slider/>
   <About/>
   <Product/>
   <Service/>
   <Testimonial/>
   <Faq/>
   <NewsLetter/>
   <Contact/>
   </>
  )
}

export default Home;


