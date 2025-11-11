import Link from 'next/link';
import { motion, scale } from "framer-motion"
import styles from './style.module.scss';
import { slide } from '../../anim';

const index = ({ data, isActive, setSelectedIndicator }) => {

  const { title, href, index } = data;

  return (
    <motion.div
      custom={index}
      variants={slide}
      animate="enter"
      exit="exit"
      initial="initial"
      className={styles.link}
      onMouseEnter={() => { setSelectedIndicator(href) }}>
      <motion.div variants={scale} animate={isActive ? "open" : "closed"}
        className={styles.indicator}></motion.div>
      <Link href={href} className={styles.link}>
        {title}
      </Link>
    </motion.div >
  )
}

export default index