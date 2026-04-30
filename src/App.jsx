import { BrowserRouter, Routes, Route } from "react-router-dom";
import photo1 from './assets/photo1.png';
import Header from './Header';
import Home from './Home';
import About from './About';
import Contact from './Contact';
import Footer from './Footer';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div>
        <div style={{backgroundColor: 'red', height: '500px', width: '100%'}}>
          <img src={photo1} alt="Photo 1" style={{width: '100%', height: '480px'}} />
        </div>
        <div style={{backgroundColor: 'blue', height: '100%', width: '100%', margintop: '500px'}}>
          <Header />
        </div>
        <div>
          {/* <div style={{backgroundColor: 'black', height: '200px', width: '10%', float: "left"}}></div> */}
          <div style={{backgroundColor: 'white', height: '100%', width: '100%', float: "left"}}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
        </div>
        <div><Footer /></div>
      </div>
    </BrowserRouter>
  );
}

export default App;