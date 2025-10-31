import React, { useState } from "react";
import logo from '../../assets/logo.png'
import { login,signup } from "../../firebase";
import netflix_spinner from '../../assets/netflix_spinner.gif'

const Login=()=>{
 
    const[signState,setSignState]=useState('Sign In')
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [loading,setLoading]=useState(false)

    const user_auth=async(event)=>{
        event.preventDefault()
        setLoading(true)
        if(signState==="Sign In"){
            await login(email,password)
        }else{
            await signup(name,email,password)
        }
        setLoading(false)
    }

    return(
        loading ? <div className="w-full h-screen flex items-center justify-center">
            <img src={netflix_spinner} alt="" className="w-12 sm:w-16 md:w-20"/>
        </div>:
        <div className="h-screen bg-cover bg-center px-[5%] sm:px-[8%] py-4 sm:py-5" style={{backgroundImage: "linear-gradient(#0000007e, #0000007e), url(/src/assets/background_banner.jpg)"}}>
        <img src={logo} className="w-28 sm:w-36 md:w-40" alt="" />
        <div className="w-full max-w-[450px] bg-black/75 rounded mx-auto px-5 py-8 sm:px-10 sm:py-12 md:px-14 md:py-14 mt-8 sm:mt-0">
            <h1 className="text-2xl sm:text-3xl font-medium mb-6 sm:mb-7">{signState}</h1>
            <form>
                {signState=="Sign Up" ? <input value={name} onChange={(e)=>{setName(e.target.value)}}  type="text" placeholder="Your name" className="w-full h-12 sm:h-14 bg-[#333] text-white my-2 sm:my-3 border-0 outline-none rounded px-4 sm:px-5 text-sm sm:text-base font-medium placeholder:text-sm placeholder:sm:text-base placeholder:font-medium"/>:<></>}
             <input value={email} onChange={(e)=>{setEmail(e.target.value)}} type="email" placeholder="Email" className="w-full h-12 sm:h-14 bg-[#333] text-white my-2 sm:my-3 border-0 outline-none rounded px-4 sm:px-5 text-sm sm:text-base font-medium placeholder:text-sm placeholder:sm:text-base placeholder:font-medium"/>
             <input value={password} onChange={(e)=>{setPassword(e.target.value)}} type="password" placeholder="Password" className="w-full h-12 sm:h-14 bg-[#333] text-white my-2 sm:my-3 border-0 outline-none rounded px-4 sm:px-5 text-sm sm:text-base font-medium placeholder:text-sm placeholder:sm:text-base placeholder:font-medium"/>
             <button onClick={user_auth} type="submit" className="w-full border-0 outline-none py-3 sm:py-4 bg-[#e50914] text-white rounded text-sm sm:text-base font-medium mt-4 sm:mt-5 cursor-pointer hover:bg-[#c11119] transition-colors">{signState}</button>
              <div className="flex items-center justify-between text-[#b3b3b3] text-xs sm:text-sm mt-3 sm:mt-4">
                <div className="flex items-center gap-1 sm:gap-2">
                    <input type="checkbox" className="w-4 h-4 sm:w-5 sm:h-5 cursor-pointer"/>
                    <label htmlFor="" className="cursor-pointer">Remember Me</label>
                </div>
                <p className="cursor-pointer hover:underline">Need Help?</p>
              </div>
            </form>
            <div className="mt-8 sm:mt-10 text-[#737373] text-xs sm:text-sm">
                {signState=="Sign In" ? <p>New to Netflix? <span onClick={()=>setSignState('Sign Up')} className="ml-1 sm:ml-2 text-white font-medium cursor-pointer hover:underline">Sign Up Now</span></p>:
                 <p>Already have account? <span onClick={()=>setSignState('Sign In')} className="ml-1 sm:ml-2 text-white font-medium cursor-pointer hover:underline">Sign in Now</span></p> }
               
            </div>
        </div>
        </div>
    )
}

export default Login