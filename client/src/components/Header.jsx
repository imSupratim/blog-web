import React from 'react'
import { useContext } from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { UserContext } from '../UserContext'

const Header = () => {
  const {setUserInfo,  userInfo} = useContext(UserContext);
  useEffect(()=> {
    fetch('http://localhost:4000/profile', {
      credentials: 'include',
    }).then(response => {
      response.json().then(userInfo =>{
        setUserInfo(userInfo);
      })
    })
  }, [])

  const logout = ()=>{
    fetch('http://locahost:4000/logout', {
      credentials: 'include',
      method: 'POST',

    })
    setUserInfo(null);
  }


  const username = userInfo?.username;

  return (
    <header>
          <Link to="/" className='logo'  style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "28px",
              fontWeight: "bold",
              color: "#2196F3",         // modern blue
              textDecoration: "none",
              letterSpacing: "1px",
              cursor: "pointer",
              transition: "0.3s"
            }}
            > BlogNest </Link> 
          <nav>
            {username && (
              <>
                <Link to='/create' style={{
                    cursor: "pointer",
                    padding: "8px 16px",
                    backgroundColor: "#2196F3",
                    color: "white",
                    borderRadius: "4px",
                    textDecoration: "none",
                    display: "inline-block"
                  }}
                >Create new post</Link>
                <a onClick={logout} style={{
                      cursor: "pointer",
                      padding: "8px 16px",
                      backgroundColor: "#f44336",
                      color: "white",
                      borderRadius: "4px",
                      textDecoration: "none",
                      display: "inline-block"
                    }}
                  >Logout</a>
              </>
            )}
            {!username &&  (
              <>
                <Link to="/login" style={{
                    cursor: "pointer",
                    padding: "8px 16px",
                    backgroundColor: "#2196F3",
                    color: "white",
                    borderRadius: "4px",
                    textDecoration: "none",
                    display: "inline-block"
                  }}
                >Login</Link>
                <Link to="/register" style={{
                      cursor: "pointer",
                      padding: "8px 16px",
                      backgroundColor: "#4CAF50",
                      color: "white",
                      borderRadius: "4px",
                      textDecoration: "none",
                      display: "inline-block"
                    }}
                  >Register</Link>
              </>
            )}
            
          </nav>
    </header>
  )
}

export default Header
