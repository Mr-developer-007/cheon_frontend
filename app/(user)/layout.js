"use client"
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import store from '@/components/Store/store'
import { GoogleOAuthProvider } from '@react-oauth/google'
import React from 'react'
import { Provider } from 'react-redux'

const layout = ({children}) => {
  return (
    <div>
      
       <GoogleOAuthProvider
          clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}
        >
      <Provider store={store}>
        <Header />
      {children}


 <Footer />


      </Provider>
      </GoogleOAuthProvider>

    </div>
  )
}

export default layout
