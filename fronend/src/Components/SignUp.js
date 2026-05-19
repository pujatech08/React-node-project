import React, { useState,useEffect} from 'react';
import { useNavigate } from 'react-router-dom';

const SignUp =()=>{
      const [name, setName] = useState("");
      const [password, setPassword] = useState("");
      const [email, setEmail] = useState("");
      const navigate = useNavigate();

      useEffect(()=>{
          const auth = localStorage.getItem("user");
          if(auth){
              navigate("/");
          }   
      },[])
      const collectData = async() =>{
          let result = await fetch("http://localhost:5000/register",{
              method:"POST",
              body:JSON.stringify({name,email,password}),
              headers:{
                  "Content-Type":"application/json"
              }
          })
          let data = await result.json();
          localStorage.setItem("user",JSON.stringify(data));
          if(data){
              navigate("/");
          }
          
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