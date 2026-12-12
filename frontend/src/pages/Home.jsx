
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="app home-page">

      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-label">
            ✨ YOUR JOURNEY, OUR CARE
          </p>

          <h2>
            A little miracle,
            <br />
            a beautiful journey.
          </h2>

          <p className="hero-description">
            Celebrate every moment of motherhood.
            Follow your baby's growth, track your pregnancy
            and keep your appointments organized.
          </p>

          <Link to="/pregnancy" className="hero-button">
            Start Your Journey →
          </Link>

          <p className="hero-caption">
            Made with love for every mother 💗
          </p>
        </div>

                <div className="hero-image">
          <img
            src="/images/hero.jpg"
            alt="Pregnant mother"
          />
        </div>
      </section>

      <section className="dashboard-section">
        <p className="hero-label">YOUR PERSONAL SPACE</p>

        <h2>Your Pregnancy Dashboard</h2>

        <p className="dashboard-description">
          Everything you need, all in one lovely place.
        </p>

        <div className="dashboard-grid">

          <Link to="/pregnancy" className="dashboard-card">
            <div className="dashboard-image">
  <img src="/images/pregnancy.jpg" alt="Pregnancy tracker" />
</div>
            <h3>Pregnancy Tracker</h3>
            <p>
              Follow your pregnancy week, trimester
              and estimated due date.
            </p>
            <span>Explore tracker →</span>
          </Link>

          <Link to="/baby-development" className="dashboard-card">
            <div className="dashboard-image">
  <img src="/images/baby.jpg" alt="Baby development" />
</div>
            <h3>Baby Development</h3>
            <p>
              Discover your little one's growth
              and milestones week by week.
            </p>
            <span>Explore development →</span>
          </Link>

          <Link to="/appointments" className="dashboard-card">
            <div className="dashboard-image">
  <img src="/images/doctor.jpg" alt="Doctor appointments" />
</div>
            <h3>Doctor Appointments</h3>
            <p>
              Keep your checkups and important
              doctor visits organized.
            </p>
            <span>Manage appointments →</span>
          </Link>

        </div>
      </section>

      <section className="home-footer">
        <h3>Every heartbeat tells a story 💕</h3>
        <p>
          PregnancyCare is an educational mini-project
          created to make your motherhood journey
          a little more organized and special.
        </p>
      </section>

    </div>
  );
}

export default Home;
