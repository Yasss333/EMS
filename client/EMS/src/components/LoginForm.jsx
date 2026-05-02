import React, { useState } from 'react'
import LoginLeftSide from './LoginLeftSide'
import { Link } from "react-router-dom"
import { ArrowBigLeftIcon, EyeIcon, EyeOffIcon } from 'lucide-react'

const LoginForm = ({ title, description }) => {

  // const [email , setEmail] = useState("")
  // const [password , setPassword] = useState("")
  // const [showPassword , setShowPassword] = useState(false)

  // const handleSubmit = (e) => {
  //   e.preventDefault()
  //   console.log({ email, password })
  // }
  const[email, SetEmail]=useState("")
  const[password, SetPassword]=useState("")
  const[hidden, sethidden]=useState(false)

  const handleSubmit=(e)=>{
    e.preventDefault()
    console.log({email, password});
    
  }
  return (
    <div className='min-h-screen flex flex-col md:flex-row gap-y-3'>
      
      <LoginLeftSide />

      <div className='flex-1 flex items-center justify-center p-6 sm:p-12'>
        
        <div className='w-full max-w-md'>

          {/* Back button */}
          <Link 
            to="/login" 
            className='inline-flex items-center gap-2 text-slate-400
            hover:text-slate-700 text-sm mb-6 transition-colors'>
            
            <ArrowBigLeftIcon size={16}/>
            Back to Portal
          </Link>

          {/* Header */}
          <div className='mb-6'>
            <h1 className='text-2xl font-semibold'>{title}</h1>
            <p className='text-slate-500 text-sm'>{description}</p>
          </div>

          {/* Form */}

          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='flex-col '>
              <label >Email</label>
              <input type="email" className='rounded-2xl' value={email}
               onChange={(e)=>SetEmail(e.target.value)} 
              placeholder='Enter Email here' required/>
            </div>
            <div className='flex flex-col'>
              <label >Password</label>
                <input type={hidden ? "text": "password"} value={password} className='rounded-2xl' onChange={(e)=>setPassword(e.target.value)} 
              placeholder='Enter Password here' required/>
              <button type='button' onClick={()=>sethidden(prev=>!prev)}>{hidden ? <EyeIcon size={18} /> :<EyeOffIcon size={18} />}</button>
            </div>
            <div className='bg-indigo-200 hover:bg-indigo-400 border hover:border-slate-500 flex items-center justify-center  p-2 rounded-2xl'>
              <button type='submit' className='font-medium' >Login</button>
            </div>
            </form>
        </div>

      </div>
    </div>
  )
}

export default LoginForm