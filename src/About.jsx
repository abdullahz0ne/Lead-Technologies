import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return (
    <div>

      {/* HEADER */}
      <div className="bg-primary text-white text-center py-5">
        <div className="container">
          <h2 className="fw-bold display-5">About Lead Technologies</h2>
          <p className="lead mt-3">
            We provide modern electrical solutions with safety, quality, and innovation.
          </p>
        </div>
      </div>

      {/* COMPANY INFO */}
      <div className="container py-5">
        <div className="row align-items-center">

          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1581092335397-9583eb92d232"
              alt="Electrical Team"
              className="img-fluid rounded shadow"
            />
          </div>

          <div className="col-md-6">
            <h3 className="fw-bold text-primary mb-3">Who We Are</h3>
            <p>
              Lead Technologies is a trusted electrical company providing services
              for homes, offices, and industries with high-quality standards.
            </p>
            <p>
              Our expert team ensures safe installation, maintenance, and modern
              smart electrical systems.
            </p>
          </div>

        </div>
      </div>

      {/* MISSION & VISION */}
      <div className="container py-5">
        <div className="row">

          <div className="col-md-6 mb-4">
            <div className="p-4 bg-danger text-white rounded shadow h-100">
              <h4 className="fw-bold">Our Mission</h4>
              <p className="mt-3">
                To provide reliable and efficient electrical services with customer satisfaction.
              </p>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="p-4 bg-warning text-dark rounded shadow h-100">
              <h4 className="fw-bold">Our Vision</h4>
              <p className="mt-3">
                To become a leading electrical company known for innovation and trust.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* STATS */}
      <div className="bg-dark text-white py-5">
        <div className="container">
          <div className="row text-center">

            <div className="col-md-4 mb-3">
              <h2 className="fw-bold">500+</h2>
              <p>Projects Completed</p>
            </div>

            <div className="col-md-4 mb-3">
              <h2 className="fw-bold">10+</h2>
              <p>Years Experience</p>
            </div>

            <div className="col-md-4 mb-3">
              <h2 className="fw-bold">100%</h2>
              <p>Client Satisfaction</p>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}

export default About;