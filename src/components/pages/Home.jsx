import React from 'react'
import { Hero } from '../Hero';
import PartnerLogos from '../PartnerLogos';
import Sevices from '../Sevices';
import { Cta } from '../Cta';
import Casestudies from '../Casestudies';
import Process from '../Process';
import Team from '../Team';
import Testimonials from '../Testimonials';
import Contact from '../Contact';

const Home = () => {
  return (
    <div className="w-full overflow-x-hidden">
        <Hero />
        <PartnerLogos />
        <Sevices />
        <Cta />
        <Casestudies />
        <Process />
        <Team />
        <Testimonials />
        <Contact />
    </div>
  )
}

export default Home