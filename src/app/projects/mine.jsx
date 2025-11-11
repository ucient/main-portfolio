'use client'
import { useScroll, useTransform, motion, useSpring } from 'framer-motion'
import Lenis from 'lenis';
import React, { useEffect, useRef } from 'react'

const Projects = () => {

  const container = useRef();
  const { scrollY } = useScroll({
    target: container,
    offset: ["start start", "end end"]
  })

  const smoothScroll = useSpring(scrollY, {
    stiffness: 70,
    damping: 25,
    mass: 0.3
  })

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      smooth: true,
      lerp: 0.08,
    });

    // Use requestAnimationFrame to continuously update the scroll
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  })

  return (
    <main ref={container} className='relative bg-black w-full h-[200vh] text-white text-7xl'>
      <Prev1 scrollY={smoothScroll} />
      <Prev2 scrollY={smoothScroll} />
    </main>
  )
}

const Prev1 = ({ scrollY }) => {

  const scale = useTransform(scrollY, [0, 0.5], [1, 0.85]);
  const rotate = useTransform(scrollY, [0, 0.5], [0, -10]);

  return (
    <motion.section style={{ scale, rotate }} className='sticky top-0 h-screen w-full px-10 py-5'>
      <div className='h-full w-full bg-blue-00 overflow-hidden border-2 border-white  rounded-2xl'>
        {/* <img className='w-full h-full object-cover' src="https://plus.unsplash.com/premium_photo-1670983037762-8ed8fef77923?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=3306" alt="" /> */}
        <video autoPlay muted loop className='w-full h-full -rotate-90 scale-200' src="./assets/video.mp4"></video>
      </div>
    </motion.section>
  )
}

const Prev2 = ({ scrollY }) => {
  return (
    <section className='h-screen w-full px-10 py-5'>
      <div className='h-full w-full bg-blue-00  overflow-hidden border-2 border-white rounded-2xl'>
        {/* <img className='w-full h-full object-cover' src="https://images.unsplash.com/photo-1623162900891-e582ab1d55a1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1760" alt="" /> */}
        <video autoPlay muted loop className='w-full h-full -rotate-90 scale-200' src="./assets/video.mp4"></video>
      </div>
    </section>
  )
}
export default Projects