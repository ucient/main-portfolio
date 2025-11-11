'use client'
import { useScroll, useTransform, motion, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import React, { useEffect, useRef } from 'react'

const Projects = () => {
  const container = useRef()

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  const smoothScrollY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
    mass: 0.3
  });

  useEffect(() => {
    const lenis = new Lenis({
      smooth: true,
      lerp: 0.1,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
  }, []);

  return (
    <main ref={container} className='relative bg-black w-full h-[300vh] text-white text-7xl'>
      <Prev1 scrollY={smoothScrollY} />
      <Prev2 scrollY={smoothScrollY} />
      <Prev3 scrollY={smoothScrollY} />
    </main>
  )
}

const Prev1 = ({ scrollY }) => {
  const scale = useTransform(scrollY, [0, 1], [1, 0.8]);
  const rotate = useTransform(scrollY, [0, 1], [0, -8]);

  return (
    <motion.section
      style={{ scale, rotate }}
      className='sticky top-0 h-screen w-full px-10 py-5 flex items-center justify-center'
    >
      <div className='relative h-[80vh] w-[70vw] overflow-hidden border-2 border-white rounded-2xl'>
        {/* <img className='w-full h-full object-cover' src="https://plus.unsplash.com/premium_photo-1670983037762-8ed8fef77923?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=3306" alt="" /> */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className='w-full h-full scale-'
          src="./assets/cylinder.webm"
        >
        </video>
          <div className='absolute top-5 left-5 bg-blue-500 flex items-center justify-center px-8 py-3 rounded-full border-2 border-white text-white'>
            <a href="https://cylinder-effect.netlify.app/" target="_blank" rel="noopener noreferrer"
             className='text-white text-3xl'> Demo </a>
          </div>
      </div>
    </motion.section>
  )
}

const Prev2 = ({ scrollY }) => {
  const opacity = useTransform(scrollY, [0.3, 1], [0, 1]);
  const scale = useTransform(scrollY, [0, 1], [1, 0.8]);
  const rotate = useTransform(scrollY, [0, 1], [0, -8]);

  return (
    <motion.section
      style={{ scale, }}
      className='sticky top-0 h-screen w-full px-10 py-5 flex items-center justify-center'
    >
      <div className='relative h-[80vh] w-[70vw] overflow-hidden border-2 border-white rounded-2xl'>
        {/* <img className='w-full h-full object-cover' src="https://images.unsplash.com/photo-1623162900891-e582ab1d55a1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1760" alt="" /> */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className='w-full h-full object-cover'
          src="./assets/simple-cloning.webm"
        ></video>
          <div className='absolute top-5 left-5 bg-blue-500 flex items-center justify-center px-8 py-3 rounded-full border-2 border-white text-white'>
            <a href="https://simple-cloning.netlify.app/" target="_blank" rel="noopener noreferrer"
             className='text-white text-3xl'> Demo </a>
          </div>
      </div>
    </motion.section>
  )
}

const Prev3 = ({ scrollY }) => {
  const scale = useTransform(scrollY, [0, 1], [1, 0.8]);
  const rotate = useTransform(scrollY, [0, 1], [0, -5]);

  return (
    <motion.section
      style={{ scale, rotate }}
      className='sticky top-0 h-screen w-full px-10 py-5 flex items-center justify-center'
    >
      <div className='relative h-[80vh] w-[70vw] overflow-hidden border-2 border-white rounded-2xl'>
        {/* <img className='w-full h-full object-cover' src="https://plus.unsplash.com/premium_photo-1670983037762-8ed8fef77923?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=3306" alt="" /> */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className='w-full h-full object-cover'
          src="./assets/show-casing.webm"
        ></video>
          <div className='absolute top-5 left-5 bg-blue-500 flex items-center justify-center px-8 py-3 rounded-full border-2 border-white text-white'>
            <a href="https://simple-showcasing.netlify.app/" target="_blank" rel="noopener noreferrer"
             className='text-white text-3xl'> Demo </a>
          </div>
      </div>
    </motion.section>
  )
}

// const Prev4 = ({ scrollY }) => {
//   // const opacity = useTransform(scrollY, [0.3, 1], [0, 1]);
//   const scale = useTransform(scrollY, [0, 1], [1, 0.8]);
//   const rotate = useTransform(scrollY, [0, 1], [0, -8]);

//   return (
//     <motion.section
//       style={{ scale,  }}
//       className='h-screen w-full px-10 py-5'
//     >
//       <div className='h-full w-full overflow-hidden border-2 border-white rounded-2xl'>
//         <img className='w-full h-full object-cover' src="https://images.unsplash.com/photo-1623162900891-e582ab1d55a1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1760" alt="" />
//         {/* <video
//           autoPlay
//           muted
//           loop
//           playsInline
//           className='w-full h-full -rotate-90 scale-200'
//           src="./assets/video.mp4"
//         ></video> */}
//       </div>
//     </motion.section>
//   )
// }

export default Projects