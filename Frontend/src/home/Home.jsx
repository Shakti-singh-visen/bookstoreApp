import React from 'react'

import Navbar from '../component/Navbar.jsx';
import Banner from '../component/Banner.jsx';
import Footer from '../component/Footer.jsx';
import Freebooks from '../component/Freebooks.jsx';
function Home() {
  return (
  <>
        <Navbar />
        <Banner />
        <Freebooks />
        <Footer />
  </>
  )
}

export default Home
