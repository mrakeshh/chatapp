import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


function Signup() {
  const navigate = useNavigate()
  const [show, setShow] = useState(false)
  return (
    <div className="w-full h-[100vh] bg-slate-200 flex items-center justify-center">
      <div className="w-full max-w-[500px] h-[600px] bg-white rounded-lg shadow-gray-400 shadow-lg flex flex-col gap-[30px] ">
        <div className="w-full h-[200px] bg-[#20c7ff] rounded-b-[30%] shadow-gray-400 shadow-lg flex items-center justify-center">
          <h1 className="text-gray-600 font-bold text-[30px] ">
            Welcome to <span className="text-white"> KuraKani</span>
          </h1>
        </div>
        <form className="w-full flex flex-col gap-[20px] items-center ">
          <input type="text" placeholder="username" className="w-[90%] h-[50px] outline-none border-2 border-[#20c7ff] px-[20px] py-[10px] bg-white rounded-lg  shadow-gray-200 shadow-lg text-gray-700 text-[19px]" />
          <input type="email" placeholder="email" className="w-[90%] h-[50px] outline-none border-2 border-[#20c7ff] px-[20px] py-[10px] bg-white rounded-lg  shadow-gray-200 shadow-lg text-gray-700 text-[19px]"  />

          <div className="w-[90%] h-[50px] border-2 border-[#20c7ff]  overflow-hidden rounded-lg  shadow-gray-200 shadow-lg relative">
            <input type={`${show? "text": "password"}`} placeholder="password" className="w-full h-full outline-none px-[20px] py-[10px] bg-[white] text-gray-700 text-[19px]"  />
            <span className="absolute top-[10px] right-[20px] text-[19px] text-[#20c7ff] cursor-pointer font-semibold " onClick={()=> setShow(prev => !prev)} >{`${show? "hide": "show"}`}</span>
          </div>

          <button className="bg-[#20c7ff] text-[20px] text-[bold] rounded-2xl w-[200px] mt-[20px] py-[10px] px-[20px] font-semibold shadow-gray-400 shadow-lg hover:shadow-inner  ">sign up</button>
          <p className="">
            Already have an account? <span onClick={()=>navigate("/login")} className="cursor-pointer text-[#20c7ff] font-bold ">Login</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;
