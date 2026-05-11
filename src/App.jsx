import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [fontSize, setFontSize] = useState('16px');

  return (
    <>
      <div>
        <nav class="navbar navbar-expand-lg navbar-light bg-light">
          <div class="container-fluid">
            <div>
              <marquee style={{ color: 'red', fontWeight: "700 !important", fontSize: fontSize }}>F5 , CTRL+F5 and Right-Click are disabled on service pages due to security/technical reasons. If unable to view page properly, clear your cookies/browser history and then try again.</marquee>
            </div>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
              <ul class="navbar-nav">
                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle" style={{ fontSize: fontSize }} href="#" id="navbarDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Language
                  </a>
                  <ul class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                    <li><a class="dropdown-item" style={{ fontSize: fontSize }} href="#">Englist</a></li>
                    <li><a class="dropdown-item" style={{ fontSize: fontSize }} href="#">Hindi</a></li>
                  </ul>
                </li>
                <li class="nav-item">
                  <a class="nav-link" onClick={() => setFontSize('18px')} href="#">A+</a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" onClick={() => setFontSize('16px')} href="#">A</a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" onClick={() => setFontSize('14px')} href="#">A-</a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <div class="header-box">
          <div class="header-left">
            <img
              src="https://vahan.parivahan.gov.in/vahanservice/vahan/javax.faces.resource/top-header-icons/VahanCitzenServicelogo.png?ln=images"
              alt="logo"
              class="logo"
            />

            <div class="inline-section responsive-header">
              <span class="govt-india">
                Government of India
              </span>

              <span class="slogan-name">
                Ministry of Road Transport and Highways
              </span>
            </div>
          </div>

          <div class="right-images">
            <img
              src="https://vahan.parivahan.gov.in/vahanservice/vahan/javax.faces.resource/images/top-header-icons/flag-mark.png"
              alt="flag"
              class="flag-img"
            />

            <img
              src="https://vahan.parivahan.gov.in/vahanservice/vahan/javax.faces.resource/top-header-icons/swachh-bharat-logo.png?ln=images"
              alt="swachh bharat"
              class="swachh-logo"
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
