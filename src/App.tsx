import { useState } from 'react'
import './App.css'

function App() {
 
  let [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  const containsCaps = (password:string): boolean=>{
    return /[A-Z]/.test(password);
  }
  const containsSpecial = (password:string): boolean=>{
    return /[!@#$%^&*]/.test(password);
  }
  const containsNum = (password:string): boolean=>{
    return /[0-9]/.test(password);
  }

  const containNonContinuousNum = (password:string): boolean=>{
    return /[0-9]{2}/.test(password[if(password.length > 1) {
      for(let i = 0; i < password.length - 1; );
  }

  const checkpass = (e: React.FormEvent<HTMLFormElement>) =>{
    e.preventDefault();
    const len = password.length;

    if(len <= 8 ) { 
      alert("Password should be 8 character");
    }
    else if(!containsCaps(password)){
      alert("Capital letter is required");
    }
    else if(!containsSpecial(password)){
      alert("Special character is required");
    }
    else if(!containsNum(password)){
      alert("Number is required");
    }
    else if(containNonContinuousNum(password)){
      alert("Number should not be continuous");
    }
  }
 
  
  //containsSpecial, containsNum,
  return (
    <>
    <div className="main">
      <form onSubmit={checkpass}>
        <div>
          <label htmlFor='email'>Email</label><br></br>
          <input id='email' type='email' placeholder='Enter your email'></input>
        </div><br></br>
        <div>
          <label htmlFor='password'>Password</label><br></br>
          <input id='password' value={password}  placeholder='Enter your password' 
          type={showPassword ? "text" : "password"}

          onChange={(e) => setPassword(e.target.value)}></input>
        </div><br></br>
        <div>
          <input type='checkbox' id='check' 
           checked={showPassword}
           onChange={(e) => setShowPassword(e.target.checked)}></input>
          <label htmlFor='check'>Show Password</label><br></br><br></br>
          <button type='submit' >Login</button>
        </div>
      </form>
    </div>

    </>
  )
}

export default App
