import React, { useState} from 'react';

const SignUp =()=>{
      const [name, setName] = useState("");
      const [password, setPassword] = useState("");
      const [email, setEmail] = useState("");

      const collectData = () =>{
          
      }
      return(
        <div className="register">
            <h1>Register</h1>
            <input type="text" className="inputBox" onChange={(e)=>setName(e.target.value)} placeholder="Enter Name" />
            <input type="text" className="inputBox" onChange={(e)=> setEmail(e.target.value)} placeholder="Enter Email" />
            <input type="text" className="inputBox" onChange={(e)=> setPassword(e.target.value)} placeholder="Enter password" />
            <button type="submit" onClick={collectData} className="appButton">Sign Up</button>
        </div>
      )
}

export default SignUp;