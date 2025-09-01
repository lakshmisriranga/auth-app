import React from 'react'
import { NavLink } from 'react-router-dom'

const Loginpage = () => {
  return (
    <>
      <div className="Loginpage">
        <div className='container'>
        <h1>Login for your account</h1>
        <form>
          <input type="text" placeholder="Username" />
          <input type="password" placeholder="Password" />
          <button type="submit">Login</button>
        </form>
        <p>Don't have an account? <NavLink to="/signup">Sign up</NavLink></p>
        </div>
      </div>
    </>
  )
}

export default Loginpage
