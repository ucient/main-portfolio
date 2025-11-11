'use client'
import Header from '../components:header';
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <main className="w-full">
      <section className="home relative w-full h-screen lg:text-7xl">
        <div className='vdodiv w-full h-screen bg-black text-white text-center absolute top-0 left-0'>
          {/* <div className='absolute w-full h-full bg-blue-600'></div> */}
          {/* <video autoPlay loop muted className='absolute z-3 w-full
          lg:scale-x-100 
          md:scale-x-50
          max-sm:scale-y-100 max-sm:h-screen' src="https://www.pexels.com/download/video/4990247/">
          </video> */}
          <div className='absolute w-full max-sm:text-5xl max-sm:text-wrap lg:text-9xl wrap-break-word font-[PP_Neue_Machina] z-4 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white'>
            <h1>Welcome to the {" "}</h1>
            <span className='relative'>
              Portfolio
              <svg
                viewBox='0 0 286 73'
                fill='none'
                className='absolute bottom-0 left-0 right-0 lg:top-0 lg:-translate-y-10'>
                <motion.path
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{
                  duration: 1.25,
                  ease: "easeIn"
                }}
                  d="M142.293 1C106.854 16.8908 6.08202 7.17705 1.23654 43.3756C-2.10604 68.3466 29.5633 73.2652 122.688 71.7518C215.814 70.2384 316.298 70.689 275.761 38.0785C230.14 1.37835 97.0503 24.4575 52.9384 1"
                  stroke="#FACC15"
                  strokeWidth="3"
                />
              </svg>
            </span>

          </div>
        </div>

        {/* <div className="marqueecontainer bg-blue-400 w-full h-screen relative overflow-hidden">
          <div className="heading absolute top-[7%] left-1/2 -translate-x-1/2 w-60 text-center">
            <h1 className="text-xl font-regular">Crafting a new paradigm of health care one that is</h1>
          </div>
          <div className="slidesF text-white w-[90%] scale-[1] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">

            <div
              className="row lft text-[43px] -translate-x-1/2 w-full flex items-center gap-10 whitespace-nowrap">
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                            max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal">
                  empathetic
                </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] max-sm:h-[2.8rem] h-[3.5rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483189_Ellipse%20845-1.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                            max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal">
                  useful
                </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483184_Ellipse%20845.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                            max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal">
                  intuitive
                </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem]overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483188_Ellipse%20845-2.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10 max-sm:gap-4">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                            max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal">
                  empathetic
                </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483185_Ellipse%20844.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10 max-sm:gap-4">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                            max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal">
                  useful
                </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483183_Ellipse%20845-6.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10 max-sm:gap-4">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                            max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal">
                  intuitive
                </h1>
              </div>
            </div>

            <div
              className="row rgt text-[43px] -translate-x-1/3 w-full flex items-center gap-10 whitespace-nowrap">
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> empathetic </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483184_Ellipse%20845.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> useful </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483183_Ellipse%20845-6.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> intuitive </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d348317a_Ellipse%20845-10.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> empathetic </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483181_Ellipse%20845-5.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> useful </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d348317e_Ellipse%20845-7.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> intuitive </h1>
              </div>
            </div>

            <div
              className="row lft text-[43px] -translate-x-2/3 w-full flex items-center gap-10 whitespace-nowrap">
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> empathetic </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483180_Ellipse%20845-4.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> useful </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483182_Ellipse%20845-8.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> intuitive </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483184_Ellipse%20845.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> empathetic </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483185_Ellipse%20844.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> useful </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483183_Ellipse%20845-6.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> intuitive </h1>
              </div>
            </div>

            <div
              className="row rgt text-[43px] -translate-x-3/4 w-full flex items-center gap-10 whitespace-nowrap">
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> empathetic </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483195_Ellipse%20845.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> useful </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483189_Ellipse%20845-1.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> intuitive </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d348317a_Ellipse%20845-10.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> empathetic </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483182_Ellipse%20845-8.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> useful </h1>
                <div
                  className="imgdiv w-[3.5rem] max-sm:w-[2.8rem] h-[3.5rem] max-sm:h-[2.8rem] overflow-hidden rounded-full ">
                  <img loading="lazy" className="w-full h-full object-cover"
                    src="https://cdn.prod.website-files.com/659dbdfd5a080be8d3483164/659dbdfd5a080be8d3483180_Ellipse%20845-4.png"
                    alt="Image_not_loaded" />
                </div>
              </div>
              <div className="elem flex items-center gap-10">
                <h1 className="font-semibold font-['PP_Neue_Machina'] text-[1.9em] 
                                    max-sm:text-[1.2em] max-sm:leading-[1.2em] max-sm:font-normal"> intuitive </h1>
              </div>
            </div>
          </div>
        </div> */}
      </section>
    </main>
  );
}