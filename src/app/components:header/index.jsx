'use client';
import { useEffect, useState } from 'react';
import Nav from './nav/index'
import styles from './style.module.scss';
import { AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

const index = () => {

    const [isActive, setIsActive] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        if (isActive) setIsActive(false)
    }, [pathname])

    return (
        <>
            <main className=''>

                <div className={styles.header}>
                    <div onClick={() => { setIsActive(!isActive) }} className={styles.button}>
                        <div className={`${styles.burger} ${isActive ? styles.burgerActive : ""}`}></div>
                    </div>
                </div>
                <AnimatePresence mode='wait'>
                    {isActive && <Nav />}
                </AnimatePresence>

                {/* <section className='border-blue-500 w-full h-screen border-8 lg:px-8 lg:py-23 flex justify-center
                                    max-sm:px-5 max-sm:py-15'
                >
                    <div className='border-zinc-500 border-4 w-full grid grid-rows-2 gap-5
                                    lg:p-8
                                    max-sm:h-[60vh] max-sm:px-4 max-sm:py-8'
                    >
                        <div className='bg- grid grid-cols-2 gap-5 lg:text-6xl text-white text-center'>
                            <div className="bg-blue-400 bg[url('https://images.unsplash.com/photo-1592609931095-54a2168ae893?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2340')] bg-cover bg-center rounded-3xl
                                            "
                            >
                                Put
                            </div>
                            <div className="bg-[salmon] bg[url('https://images.unsplash.com/photo-1592609931095-54a2168ae893?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2340')] rounded-xl">
                                Somthing in
                            </div>
                        </div>

                        <div className='bg- absolute top-[50%] left-[50%] max-sm:top-[40%] translate-[-50%] flex items-center justify-center'>
                            <div className='bg-white cursor-pointer select-none lg:text-6xl lg:px-10 lg:py-6 rounded-[50%]
                                            max-sm:text-5xl max-sm:px-8 max-sm:py-4'
                            >
                                +
                            </div>
                        </div>

                        <div className='bg- grid grid-cols-2 gap-5 lg:text-6xl text-white text-center'>
                            <div className='bg-[lightgreen] rounded-3xl'>it</div>
                            <div className='bg-red-400 rounded-3xl'>...</div>
                        </div>
                    </div>
                </section>

                <section className='bg-gradient-to-b h-screen text-white'>
                    <h1 className='text-center lg:text-7xl max-sm:text-2xl'>
                        So let's bring you there...
                    </h1>

                    <About/>
                </section> */}
            </main>
        </>
    )
}

export default index