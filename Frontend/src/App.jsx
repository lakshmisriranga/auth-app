import Loginpage from "./Components/Loginpage";
import "./App.css";
import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import { NavLink } from "react-router-dom";
import Singuppage from "./Components/Singuppage";
import Homepage from "./Components/Homepage";


const App = () => {


  // theme (light/dark)
    const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    return (
      <>
        <Router>
          <nav className="navbar">
            <ul>
            <li><img src = "https://dm0qx8t0i9gc9.cloudfront.net/watermarks/image/rDtN98Qoishumwih/creative-illustration-of-hindu-lord-ganesha-on-colorful-background_zyn8IOou_SB_PM.jpg" alt="Mern Logo" /></li>
            <li><NavLink to="/signup"><button>Sign Up</button></NavLink></li>
            <li><NavLink to="/login"><button>Login</button></NavLink></li>
            <li>
              <button
                        className="theme-toggle"
                        onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
                        title="Toggle theme"
                    >
                        {theme === "light" ? "🌙" : "☀️"}
                    </button>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/login" element={<Loginpage />} />
          <Route path="/signup" element={<Singuppage />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
