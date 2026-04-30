import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import panalimg from './assets/eltrialcal panal.jpeg';
import maintenanceimg from './assets/maintain.png';
import maintainceimg from './assets/maintaince.png';
import solorimg from './assets/solor.png';
import workimg from './assets/working.png';

function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <div className="bg-primary text-white text-center py-5">
        <div className="container">
          <h1 className="fw-bold display-4">Welcome to Lead Technologies</h1>
          <p className="lead mt-3">
            Professional Electrical Solutions for Homes, Offices & Industries
          </p>
        </div>
      </div>

      {/* CAROUSEL */}
      <div id="carouselExample" className="carousel slide">
        <div className="carousel-inner">
          {[maintenanceimg, maintainceimg, "https://images.unsplash.com/photo-1581092160562-40aa08e78837"].map((img, index) => (
            <div className={`carousel-item ${index === 0 ? "active" : ""}`} key={index}>
              <img
                src={img}
                className="d-block w-100"
                style={{ height: "400px", objectFit: "cover" }}
                alt="slide"
              />
            </div>
          ))}
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* SOLAR SECTION */}
      <div className="container py-5">
        <div className="row align-items-center">
          
          <div className="col-md-6 text-center">
            <h3 className="fw-bold text-primary">Solar Installation</h3>
            <p className="text-warning fs-5">
              Solar Power Installation and Energy Optimization
            </p>
            <p>
              Solar installation involves setting up photovoltaic panels to convert sunlight into electricity.
              It provides clean and renewable energy for homes and industries while reducing electricity costs.
            </p>
            <a href="#" className="btn btn-primary btn-lg mt-3">Watch Our Work</a>
          </div>

          <div className="col-md-6">
            <img src={solorimg} className="img-fluid rounded shadow" alt="solar" />
          </div>

        </div>
      </div>

      {/* SERVICES SECTION */}
      <div className="container py-5">
        <div className="row align-items-center flex-md-row-reverse">
          
          <div className="col-md-6 text-center">
            <h3 className="fw-bold text-primary">Other Services</h3>
            <p className="text-warning fs-5">
              High-quality electrical solutions
            </p>
            <p>
              Electrical work includes installation, maintenance, and troubleshooting of systems.
              We ensure safe and efficient power distribution for all environments.
            </p>
            <a href="#" className="btn btn-primary btn-lg mt-3">Watch Our Work</a>
          </div>

          <div className="col-md-6">
            <img src={workimg} className="img-fluid rounded shadow" alt="work" />
          </div>

        </div>
      </div>

      {/* SERVICES LIST */}
      <div className="bg-dark text-white text-center py-5">
        <div className="container">
          <h2 className="fw-bold mb-4">Our Services</h2>

          <div className="row">
            {[
              "Electrical Wiring",
              "Solar Installation",
              "Maintenance",
              "Smart Systems",
              "Home Automation",
              "Industrial Solutions"
            ].map((service, index) => (
              <div className="col-md-4 mb-3" key={index}>
                <div className="p-3 border rounded bg-secondary">
                  {service}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

    </div>
  );
}

export default Home;