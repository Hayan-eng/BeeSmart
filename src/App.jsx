import "./App.css";
import Home from "./Home";
import GameBoard from "./components/GameBoard";
import { Routes, Route, BrowserRouter, Link } from "react-router-dom";

import Logo from "./assets/LOGO.png";
import PlayLogo from "./assets/play-logo.png";
import "@fontsource/fuzzy-bubbles";

function NavBar() {
  return (
    <>
      <nav className="nav">
        <div className="nav-logo">
          <Link to="/">
            <img src={Logo} alt="" />
          </Link>
        </div>

        <div className="nav-links">
          <ul>
            <li>
              <Link className="nav-a" to="/">
                Home
              </Link>
            </li>
            <li>
             <button
                className="nav-a"
                onClick={() => document.getElementById("about").scrollIntoView({ behavior: "smooth" })}
              >
                About
            </button>
            </li>
            </ul>

              <div className="nav-play-btn">
                <Link to="/Play">
                  Play now
                </Link>
                <img className="play-logo" src={PlayLogo} alt="" />
              </div>
        </div>
        
      </nav>

      <div className="jj">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1280 140"
          preserveAspectRatio="none"
        >
          <path d="M0 0v100c20 17.3 40 29.51 80 29.51 51.79 0 74.69-48.57 151.75-48.57 73.72 0 91 54.88 191.56 54.88C543.95 135.8 554 14 665.69 14c109.46 0 98.85 87 188.2 87 70.37 0 69.81-33.73 115.6-33.73 55.85 0 62 39.62 115.6 39.62 58.08 0 57.52-46.59 115-46.59 39.8 0 60 22.48 79.89 39.69V0z"></path>
        </svg>
      </div>
    </>
  );
}

function Footer() {
  return (
    <>
      <div className="jj-flip">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1280 140"
          preserveAspectRatio="none"
        >
          <path d="M0 0v100c20 17.3 40 29.51 80 29.51 51.79 0 74.69-48.57 151.75-48.57 73.72 0 91 54.88 191.56 54.88C543.95 135.8 554 14 665.69 14c109.46 0 98.85 87 188.2 87 70.37 0 69.81-33.73 115.6-33.73 55.85 0 62 39.62 115.6 39.62 58.08 0 57.52-46.59 115-46.59 39.8 0 60 22.48 79.89 39.69V0z"></path>
        </svg>
      </div>

      <footer>
        <div class="footer-col">
          <div className="logo">
            <img src={Logo} alt="" />
          </div>
          <p>
            BeeSmart is one complete educational game for children aged 4–7
            years.
          </p>
        </div>

        <div class="footer-col">
          <h4>Pages</h4>
          <a href="#">Home</a>
          <a href="#">About</a>
        </div>

        <div class="footer-col">
          <h4>Contact</h4>
          <p>+963999555454</p>
          <p>Syria-B4F2</p>
        </div>

        <div class="footer-col">
          <h4>Social Media</h4>
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
        </div>
      </footer>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-background">
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Play" element={<GameBoard />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
