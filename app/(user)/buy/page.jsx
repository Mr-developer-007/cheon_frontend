import React, { Suspense } from 'react'
import CheckoutPage from './CheckoutPage'

const page = () => {
  return (
    <div>
      <Suspense fallback={<div>Loading....</div>}>
        <CheckoutPage />
      </Suspense>
    </div>
  )
}

export default page
