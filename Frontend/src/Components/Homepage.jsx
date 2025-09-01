import { NavLink } from "react-router-dom";

const Homepage = () => {
  return (
    <>
    <div className="Homepage">
      <h1>Welcome to our MERN-AUTH App</h1>
      <p>This is a simple application built with the MERN stack.</p>
      <p>It is a Example application.</p>
      <p>It allows users to register, log in, and access protected routes.</p>
      <p>Get started by logging in or signing up!</p>
      <NavLink to="/login">
        <button>Login</button>
      </NavLink>
      <NavLink to="/signup">
        <button>Sign Up</button>
      </NavLink>
      <p>Already have an account? Log in to access your dashboard.</p>
      <p>Need help? Contact our support team.</p>
      <p>THANK YOU FOR VISITING!</p>
      </div>
    </>
  )
}

export default Homepage
