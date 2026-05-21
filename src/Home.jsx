import HeroLogo from "./assets/hero-logo.PNG";
import About1 from "./assets/about1.PNG";
import About2 from "./assets/about2.PNG";
import About3 from "./assets/about3.PNG";
import Level1 from "./assets/level1.PNG";
import Level2 from "./assets/level2.PNG";
import Level3 from "./assets/level3.PNG";

import Float1 from "./assets/cloud-1.png";
import Float2 from "./assets/cloud-2.png";
import Float3 from "./assets/cloud-3.png";
import Float4 from "./assets/cloud-4.png";
import Float5 from "./assets/bee-float.png";
import Float6 from "./assets/cloud.png";
import PlayLogo from "./assets/play-logo.png";

import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <>
      <section class="hero">
        <div class="hero-img">
            <img src={HeroLogo} alt="Bee Character"/>
        </div>

        <div class="hero-text">
            <h2 className="blue-span">Learn English with</h2>
            <h1><span className="orange-span">Bee</span ><span className="blue-span">Smart</span></h1>
            <p>One game. Three fun levels. <br/> Letters – Phonics – Colors.</p>
            
            <div className="hero-play-btn">
              <Link className="nav-a" to="/Play">
                Play now
              </Link>
              <img className="play-logo" src={PlayLogo} alt="" />
            </div>

            <p class="sub">Join the blue bee adventure</p>
        </div>

        <img className="float float-1" src={Float1} alt="" />
  <img className="float float-2" src={Float2} alt="" />
  <img className="float float-3" src={Float3} alt="" />
  <img className="float float-4" src={Float4} alt="" />
    </section>

    <section className="about" id="about">
        <h2>About <span>Bee</span ><span className="orange-span">Smart</span></h2>
        <p>BeeSmart is one complete educational game for children aged 4–7 years.</p>

        <div class="features">
            <div class="feature">
                <img src={About1} alt="" />
            </div>

            <div class="feature">
                <img src={About2} alt="" />
            </div>

            <div class="feature">
                <img src={About3} alt="" />
            </div>
        </div>

          <img className="float float-5" src={Float5} alt="" />
          <img className="float float-6" src={Float6} alt="" />

    </section>

    <section class="levels">
        <h2><span className="blue-span">The <span className="orange-span">3</span> Levels</span></h2>
        <p>Complete one level to unlock the next</p>

        <div class="features">
            <div class="feature">
                <img src={Level1} alt="" />
            </div>

            <div class="feature">
                <img src={Level2} alt="" />
            </div>

            <div class="feature">
                <img src={Level3} alt="" />
            </div>
        </div>

        
    </section>
    </>
  );
}

export default Home;
