import React from 'react'
import { HeroButton } from './buttons/HeroButton';

export const Hero = () => {
  return (
    <div className="flex justify-between  items-center mx-auto max-w-7xl min-h-screen">
        <div className="max-w-lg flex flex-col gap-10">
            <h1 className="text-5xl">Navigating the digital landscape for success</h1>
            <p >We are a digital consultancy that helps businesses navigate the ever-changing digital landscape. We provide strategic guidance and support to help our clients achieve their goals and succeed in the digital world.</p>
            <HeroButton />
        </div>
        <div className="mt-16">
            <img src="./Illustration.png" alt="hero-image" className="h-120"/>
        </div>
    </div>
  )
}

export default Hero;