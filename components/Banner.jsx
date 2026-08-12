import Image from 'next/image'
import React from 'react'

const Banner = () => {
  return (
    <div>
      <Image  src={"/Images/banner1.webp"}  alt='Banner' width={900} height={700} className='w-full'/>
    </div>
  )
}

export default Banner
