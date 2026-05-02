  import React from 'react'
  import LoginLeftSide from '../components/LoginLeftSide'
  import {Link} from "react-router-dom"
  import {ArrowRightIcon, ShieldAlertIcon, UserIcon} from "lucide-react"
  const LoginLanding = () => {
      const availableoptions=[
        {
          to:"/login/admin",
          title:"Admin Portal",
          description:"This is a description of Admin option",
          icon:ShieldAlertIcon
      }
        ,{
          to:"/login/employee",
          title:"Employee Portal",
          description:"This is a description of EMploy option",
          icon:UserIcon
      }]
    return (
      <div className='min-h-screen flex flex-col md:flex-row'>
        <LoginLeftSide />
        <div className='w-full md:w-1/2  p-6 flex flex-col 
        items-center justify-center relative overflow-y-auto min-h-screen '>
          <div className='w-full max-w-md animate-fade-in relative z-10'>
            {/* Header */}
            <div className='text-center md:text-left mb-10 '>
              <h1 className='text-4xl font-Medium tracking-tight mb-3'>Welcome</h1>
              <p className='text-slate-800 '>Select your portal to start enter this appliaction </p>
            </div>

            {/* OPtions */}

            <div className='space-y-6'>
              {availableoptions.map((options)=>
                <Link key={options.to} to={options.to} >
                  <div className='flex justify-around bg-slate-200 group border-slate-800 hover:bg-indigo-500/20   justify-between mb-3 border-1 rounded-2xl p-4 '>
                    <h3 className='font-medium'>{options.title}</h3>
                  <ArrowRightIcon className='w-5 h-5'/> 
                  </div>
                </Link>
                )}
                
            </div>
            {/* Fotter */}
            <div >
              <p className='font-sm text-slate-400 mt-15 text-center'>© {new Date().getFullYear()} <a href="https://github.com/Yasss333">Yash Mandhare </a>.All Rights extempted</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  export default LoginLanding