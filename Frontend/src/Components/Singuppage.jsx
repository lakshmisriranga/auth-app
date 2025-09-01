import React from 'react'
import { NavLink } from 'react-router-dom'

const Singuppage = () => {
  return (
    <>
    <div className="Singuppage">
     <div className='container'>
      <h1>Sign Up</h1>
      <form>
        <input type="text" placeholder="Username" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Sign Up</button>
        <p>Already have an account? <NavLink to="/">Login</NavLink></p>
      </form>
    </div>
    </div>
    </>
  )
}

export default Singuppage
