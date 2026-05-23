import React, { useState } from 'react'
import "../../style/form.scss";
import axios from "axios";
import { Link, useNavigate } from 'react-router';
import UseAuth  from '../../../Hooks/UseAuth';
const Register = () => {
    const [username, setusername] = useState("");
    const [password, setpassword] = useState("");
    const [email, setemail] = useState("");
      const {handleregister , user , loading} = UseAuth()
      const navigate = useNavigate()
      async function submithandle(e){
    e.preventDefault();
     if (!username || !password || !email) return alert("Please fill all fields");
 try{
  await handleregister(username , email , password)
  navigate('/feed')
 }
 catch(err){
  console.log(err)
 }


  }
if (loading) {
  return (
    <div className='container'>
      <h1>loading ....</h1> 
    </div>
  );
}
  return (
       <div className='container'>
<div className="box">
        <h2>register page</h2>
   <form onSubmit={submithandle}>
    <input type='text'
        onInput={(e)=>{
              setusername(e.target.value)
            }}
    
    placeholder='enter username' name='username'></input>
    <input type='email'
        onInput={(e)=>{
              setemail(e.target.value)
            }}
    placeholder='enter email' name='email' ></input>
    <input type='password'
        onInput={(e)=>{
              setpassword(e.target.value)
            }}
    placeholder='enter password' name='password' ></input>

    <button>login</button>
    
    </form>   
    <Link to='/' className='link'>
    <h4>alreay account login here</h4>
    
    </Link>
</div>

    </div>
  )
}

export default Register
