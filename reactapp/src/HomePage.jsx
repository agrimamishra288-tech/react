import React, { Component, useState } from 'react'

function homepage(){
    const[login,setLogin]=useState(false)
    if(login){
        return<><button onClick={()=>setLogin(false)}>Logout</button></>
    }else{
        return<><button onClick={()=>setLogin(false)}>Login</button></>
    }
}