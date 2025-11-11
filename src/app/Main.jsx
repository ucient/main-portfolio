import React from 'react'
import Header from './components:header'
import Home from './home/Home'
import Projects from './projects/page'
const main = () => {
  return (
    <>
      <main className='w-full h-screen bg-black'>
          <Header />
          <Home />
          <Projects />
      </main>
    </>
  )
}

export default main
