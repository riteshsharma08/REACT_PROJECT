import './App.css'
function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand" href="#">
            My Portfolio
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#projects">Projects</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="bg-primary text-white text-center py-5"
      >
        <div className="container">
          <h1>Hello, I'm Ritesh Sharma</h1>
          <p className="lead">
            Frontend Developer | React Developer
          </p>
          <button className="btn btn-light">
            Download Resume
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-5">
        <div className="container">
          <h2 className="text-center mb-4">About Me</h2>
          <p className="text-center">
            I am a web developer skilled in HTML, CSS,
            JavaScript, Bootstrap, React, Git, and GitHub.
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-light py-5">
        <div className="container">
          <h2 className="text-center mb-4">Projects</h2>

          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card shadow">
                <div className="card-body">
                  <h5 className="card-title">
                    Responsive Website
                  </h5>
                  <p className="card-text">
                    Built using Bootstrap 5.
                  </p>
                  <button className="btn btn-primary">
                    View Project
                  </button>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="card shadow">
                <div className="card-body">
                  <h5 className="card-title">
                    React Todo App
                  </h5>
                  <p className="card-text">
                    Task management application.
                  </p>
                  <button className="btn btn-primary">
                    View Project
                  </button>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="card shadow">
                <div className="card-body">
                  <h5 className="card-title">
                    Portfolio Website
                  </h5>
                  <p className="card-text">
                    Personal portfolio using React.
                  </p>
                  <button className="btn btn-primary">
                    View Project
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-5">
        <div className="container">
          <h2 className="text-center mb-4">Contact Me</h2>

          <form className="w-50 mx-auto">
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Your Name"
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Your Email"
            />

            <textarea
              className="form-control mb-3"
              rows="4"
              placeholder="Message"
            ></textarea>

            <button className="btn btn-primary w-100">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3">
        <p className="mb-0">
          © 2026 Ritesh Sharma. All Rights Reserved.
        </p>
      </footer>
    </>
  );
}

export default App;