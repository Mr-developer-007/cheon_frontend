import React from 'react'

const HeroSection = () => {
  return (
    <div className=''>
      <div className='hidden md:block '>
<img src="/Images/desktop.webp" alt="" className='w-full h-full' />
      </div>

      <div className=' md:hidden '>
<img src="/Images/mobile.webp" alt="" className='w-full h-full' />
      </div>
    </div>
  )
}

export default HeroSection
