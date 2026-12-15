
import heroImage from "./assets/peopleflow-hero.png";
import "./Landingpage.css";

const features = [
  {
    icon: "👥",
    title: "Employee Management",
    description: "Manage employee data effortlessly.",
  },
  {
    icon: "👤",
    title: "Onboarding",
    description: "Automate joining workflows.",
  },
  {
    icon: "🛡️",
    title: "Access Governance",
    description: "Control application access.",
  },
  {
    icon: "✓",
    title: "Approval Workflows",
    description: "Streamline approvals for managers.",
  },
];

function Landingpage() {
  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="logo">
          <span className="logo-icon">
            <span>✿</span>
          </span>
          Employee360
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="/login" className="login-btn">
          Login
        </a>
      </header>

      {/* Hero Section */}
      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="tagline">
              EMPLOYEE LIFECYCLE MANAGEMENT
            </span>

            <h1>
              Employee Onboarding,
              <br />
              Access Governance &
              <br />
              Offboarding Platform
            </h1>

            <p className="hero-description">
              Manage People. Streamline Processes.
              <br />
              Govern Access.
            </p>

            <div className="hero-buttons">
              <a href="/login" className="primary-btn">
                Get Started <span>→</span>
              </a>

              <a href="#features" className="secondary-btn">
                Learn More
              </a>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="hero-illustration">
            <img
              src={heroImage}
              alt="Employee management and access security illustration"
            />
          </div>

          {/* Feature Cards */}
          <div className="feature-container" id="features">
            {features.map((feature, index) => (
              <div className="feature-card" key={index}>
                <div className="feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section className="about-section" id="about">
          <span className="tagline">
            ABOUT EMPLOYEE360
          </span>

          <h2>
            Simplifying the Complete Employee Journey
          </h2>

          <p>
            Employee360 is an Employee Onboarding, Access
            Governance & Offboarding Management System that
            connects HR, managers and employees in one
            centralized platform.
          </p>
        </section>

        {/* Footer */}
        <footer id="contact">
          <h2>Employee360</h2>

          <p>
            Employee Onboarding, Access Governance &
            Offboarding Management System
          </p>

          <p className="copyright">
            © 2026 Employee360. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default Landingpage;
