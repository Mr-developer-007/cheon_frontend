"use client"
import AdminSidebar from '@/components/AdminSidebar'
import React from 'react'

const layout = ({children}) => {
  return (
    <div className='flex h-screen '>

      
      <AdminSidebar />
      <div className='h-screen overflow-auto w-full'>
 {children}
      </div>
     
    </div>
  )
}

export default layout
