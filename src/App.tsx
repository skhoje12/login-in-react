import { useState } from 'react'
import './App.css'

function App() {
 
  let [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  let containsCaps : (password:string) =>boolean;
  let containsNum : (password:string) =>boolean;
  let containsSpecial : (password:string) =>boolean;
  let nonContinuousNum : (password:string) =>boolean;
  let nonContinuousAlpha : (password:string) =>boolean;
  let containsSmall : (password: string) => boolean;


  containsNum = (password) =>{
    return /[0-9]/.test(password);
  }
  
  nonContinuousNum = (password) =>{
    let passNum = password.match(/[0-9]/g);
    if(passNum == null){
      return true;
    }else{ 
    for(let i=1; i<passNum.length; i++){
      if(Number(passNum[i-1]) + 1 == Number(passNum[i])){
        return false;
      }
    }}return true;
  }
  
  containsSmall = (password) => {
  return /[a-z]/.test(password);
  }
   nonContinuousAlpha = (password) =>{
    let alphabetNum = password.match(/[A-Z]/g);
    if(alphabetNum == null){
      return true;
    }else{ 
    for(let i=1; i<alphabetNum.length; i++){
      if(alphabetNum[i - 1].charCodeAt(0) + 1 == alphabetNum[i].charCodeAt(0)){
        return false;
      }
    }
   }return true;
  }

  containsSpecial = (password) =>{
    return /[&*%#@$]/.test(password);
  }

  containsCaps = (password)=>{
    return /[A-Z]/.test(password);
  }

  const checkpass = () =>{
    const len = password.length;

    if(len < 8 || !containsSmall(password) || !containsCaps(password) || !nonContinuousAlpha(password) || !nonContinuousNum(password) || !containsSpecial(password) || !containsNum(password)){ 
      alert("invalid password");
    }
  }
 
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
