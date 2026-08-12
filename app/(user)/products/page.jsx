import React, { Suspense } from 'react'
import ProductsSection from './ProductsSection'
import Loader from '@/components/Loader'

const page = () => {

  return (
    <div className='min-h-screen'>
      
<Suspense fallback={<Loader />}>
    <ProductsSection  />
</Suspense>


    </div>
  )
}

export default page
