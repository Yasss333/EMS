import React from 'react'

const LoginLeftSide = () => {
  return (
    <div className='hidden md:flex w-1/2 bg-indigo-950 relative overflow-hidden
    border-r border-slate-200'>
        <div className='absolute top-30 left-30 w-72 h-72 
        rounded-full bg-indigo-500/20 blur-2xl'></div>
        <div className=' flex  flex-col justify-center mx-auto  '  >
            <h1 className='text-4xl lg:text-5xl font-medium text-white'>Employee <br/>Management System</h1>
            <p className='text-slate-100/50 font-sans '>A full End-to-end employee managemnt system </p>
        </div>
    </div>
  )
}

export default LoginLeftSide