import React, { useState } from 'react';
import '../../style/form.scss'
import { Link, useNavigate } from 'react-router'; // Correct import
import  UseAuth  from '../../../Hooks/UseAuth';

const Login = () => {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  
  // Destructure from your custom hook
  const { handlelogin, loading } = UseAuth();
  const navigate = useNavigate();

  const submithandle = async (e) => {
    e.preventDefault();
    if (!username || !password) return alert("Please fill all fields");

    try {
      await handlelogin(username, password);
      console.log("Login successful");
      navigate('/feed'); 
    } catch (err) {
      console.error("Login component error:", err);
    }
  };
if(loading){
  return (
    <div className="container">
      <h1>loading</h1>
    </div>
  )
}
  return (
    <div className='container'>
      <div className="box">
        <h2>Login Page</h2>
        <form onSubmit={submithandle}>
          <input
            type='text'
            onInput={(e)=>{
              setusername(e.target.value)
            }}
            placeholder='Enter username'
            name='username'
          />

          <input
            type='password'
             onInput={(e)=>{
              setpassword(e.target.value)
            }}
            placeholder='Enter password'
            name='password'
          />

          <button >
          login
          </button>
        </form>

        <Link to='/register' className='link'>
          <h4>Don't have an account? Register here</h4>
        </Link>
      </div>
    </div>
  );
};

export default Login;