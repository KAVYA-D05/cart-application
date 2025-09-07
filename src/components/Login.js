import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext';
import Shop from './Shop';

export default function Login() {
//from shared box we take
//user - who is looged in -null if empty
// login -function to set user
//logout -function to clear user

const{user,login,logout}=useAuth();
const{theme,toggleTheme}=useTheme();

//local state variable to capture the user name
const [name,setName]=useState("");

//style
const appStyle={
    background:theme==="light"?"#fff":"#333",
    color:theme==="light"?"#333":"#fff",
    minHeight:"100vh",
    padding:"20px"
}
if(user){
    return (
        <div style={appStyle}>
            <h2>Hi {user}. Welcome to coding world!!</h2>
            <button onClick={logout}>logout</button>
            <button onClick={toggleTheme}>Toggle Theme</button>
            <Shop/>
        </div>
    )
}
  return (
    <div style={appStyle}>
      <input type='text' placeholder='Enter your Name' value={name}
      onChange={(e) => setName(e.target.value)} />
        <button onClick={()=>login(name)}>login</button>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  )
}
