import Link from './Link';
import { motion } from "motion/react"
import styles from './style.module.scss';
import { menuSlide } from '../anim';
import Curve from './Curve/index'
import Footer from './Footer/index'
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const navItems = [
    { title: "Home", href: "/", },
    { title: "About", href: "/about", },
    { title: "Projects", href: "/projects", },
    { title: "Contact", href: "/contact", },
];
const index = () => {


    const pathname = usePathname();
    const [selectedIndicator, setSelectedIndicator] = useState(pathname);


    return (
        <motion.div
            variants={menuSlide}
            animate="enter"
            exit="exit"
            initial="initial"
            className={styles.menu}
        >
            <div className={styles.body}>
                <div onMouseLeave={() => { setSelectedIndicator(pathname) }} className={styles.nav}>
                    <div className={styles.header}>
                        <p> Navigation </p>
                    </div>
                    {
                        navItems.map((data, index) => {
                            return (
                                <Link key={index} data={{ ...data, index }}
                                    isActive={selectedIndicator == data.href}
                                    setSelectedIndicator={setSelectedIndicator}>
                                </Link>
                            )
                        })
                    }
                </div>
                <Footer />
            </div>
            <Curve />
        </motion.div>
    )
}

export default index