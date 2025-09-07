import React, { createContext, useContext, useState } from 'react'

    //createContext()-create a box to hold the data
    //authcontext is a user defined variable that stores in box
    const AuthContext=createContext();
 
    //authprovider - person who fills the box and let others to use
    export function AuthProvider({children}){
    const [user,setUser]=useState(null);//when nobody logged in null 

    //login (name) puts user's name inside the box
    const login =(name)=>setUser(name );
   
    //logout clears the user's name from the box 
    const logout=()=>setUser(null);
      return (
    <AuthContext.Provider value={{user,login,logout}}>
     {children}
    </AuthContext.Provider>
  )
} 
export function useAuth()
{
    return useContext(AuthContext);
}
    


  
