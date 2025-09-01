import { useState } from 'react'
import './App.css'

import React from 'react'

function App() {
  const[isLogin, setIsLogin]=useState(true)
  return (
    <div className='container'>
      <div className="content">
        <div className="he"><h3>
          LoginForm</h3>
          <button className={isLogin ? "active":""} onClick={()=>setIsLogin(true)}>Login</button> &nbsp;
          <button className={!isLogin ? "active":"" } onClick={()=>setIsLogin(false)}>signUp</button>
          </div>
          {isLogin ? <>
    <div>
    <h2>LoginForm</h2>
    <input type="email" placeholder='email'/><br/>
    <input type="password" placeholder="password"/><br/>
    <a herf='#'>ForgetPassword</a><br/>
    <button>Login</button>
    <p>you remember me?</p>
    <a herf='#' onClick={()=>setIsLogin(false)}>signup now</a>
    
  </div>
  </>:<>
  
    
    <h2>signUpform</h2>
    <input type="email" placeholder='email'/><br/>
    <input type="password" placeholder="password"/><br/>
    <input type="conformPassword" placeholder='conformpassword'/><br/>
    <button className="hi">SignUp</button>
    
  
    </>
}
    </div>
    </div>

  );
};


export default App;