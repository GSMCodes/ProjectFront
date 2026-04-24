import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
import { handleSuccess ,handleFailure } from '../utils'


const Login = () => {

    const [loginInfo, setloginInfo] = useState({
        email:'',
        password:''
    })

    const navigate = useNavigate();

    const handleChange = (e) =>{
        const {name, value} = e.target;
        console.log(name, value);
        const copyloginInfo = {...loginInfo};
        copyloginInfo[name] = value;
        setloginInfo(copyloginInfo);
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        const {email, password} = loginInfo;

        if(!email || !password) {
            return handleFailure('All fields as required');
        }

        try{
            const url = 'http://localhost:8080/auth/login'
            const response = await fetch(url, {
                method:"POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(loginInfo)
            });
            const result = await response.json();
            const {success, message, jwtToken, username, error} = result;
            if(success){
              handleSuccess(message);
              localStorage.setItem('token', jwtToken);
              localStorage.setItem('loggedInUser', username)
              setTimeout(() => {
                navigate('/parser');
              }, 1000)
            }
            else if (error){
              const detail = error?.details[0].message;
              handleFailure(detail)
            } else if (!success){
              handleFailure(message);
            }
        } catch (err){
            handleFailure(err);
        }
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
  
  <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl flex overflow-hidden">
    
    {/* LEFT PANEL */}
    <div className="hidden md:flex w-1/2 bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex-col items-center justify-center px-10 py-16 rounded-r-[120px]">
      
      <h2 className="text-4xl font-bold mb-4">Welcome Back!</h2>
      
      <p className="text-sm text-center mb-6 opacity-90">
        Enter your personal details to use all of our features
      </p>

      <Link
        to="/signup"
        className="border border-white px-6 py-2 rounded-full hover:bg-white hover:text-indigo-600 transition"
      >
        SIGN UP
      </Link>
    </div>

    {/* RIGHT PANEL */}
    <div className="w-full md:w-1/2 flex flex-col justify-center px-8 py-12">
      
      <h2 className="text-3xl font-semibold text-gray-800 text-center mb-2">
        Create Account
      </h2>

      <p className="text-sm text-gray-500 text-center mb-6">
        Use your email for registration
      </p>

      <form className="space-y-4" onSubmit={handleLogin}>
        
        <input
        name='email'
        onChange={handleChange}
          type="email"
          placeholder="Email"
          className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={loginInfo.email}
        />

        <input
        name = 'password'
        onChange={handleChange}
          type="password"
          placeholder="Password"
          className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={loginInfo.password}
        />

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-full hover:opacity-90 transition font-medium"
        >
          LOG IN
        </button>
      </form>
    </div>

  </div>
</div>
  )
}

export default Login