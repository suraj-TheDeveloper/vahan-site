import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import { useTranslation } from "react-i18next";

function App() {
  const [fontSize, setFontSize] = useState('16px');
  const { t, i18n } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <>
      <div>
        <div className="top-header-box">
          <div className="top-header-left">
            <marquee className="header-marquee" style={{ fontSize: fontSize }}>
              {t("securityMessage")}
            </marquee>
          </div>

          <div className="top-header-right">
            <div className="language-dropdown dropdown">
              <button
                className="btn dropdown-toggle language-btn"
                type="button"
                data-bs-toggle="dropdown"
              >
                Language
              </button>

              <ul className="dropdown-menu" style={{ fontSize: fontSize }}>
                <li>
                  <button className="dropdown-item" onClick={() => changeLanguage("en")}>
                    English
                  </button>
                </li>

                <li>
                  <button className="dropdown-item" onClick={() => changeLanguage("hi")}>
                    Hindi
                  </button>
                </li>
              </ul>
            </div>

            <button
              className="font-btn"
              onClick={() => setFontSize("18px")}
            >
              A+
            </button>

            <button
              className="font-btn"
              onClick={() => setFontSize("16px")}
            >
              A
            </button>

            <button
              className="font-btn"
              onClick={() => setFontSize("14px")}
            >
              A-
            </button>
          </div>
        </div>
        <div class="header-box">
          <div class="header-left">
            <img
              src="https://vahan.parivahan.gov.in/vahanservice/vahan/javax.faces.resource/top-header-icons/VahanCitzenServicelogo.png?ln=images"
              alt="logo"
              class="logo"
            />

            <div class="inline-section responsive-header">
              <span class="govt-india" style={{ fontSize: fontSize }}>
                {t("government")}
              </span>

              <span class="slogan-name" style={{ fontSize: fontSize }}>
                {t("ministry")}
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
        <nav class="navbar navbar-expand-lg navbar-light bg-light">
          <div class="container-fluid">
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
              <ul class="navbar-nav me-auto mb-2 mb-lg-0" style={{ fontSize: fontSize }}>
                <li class="nav-item"><a href="#" class="nav-link">{t("knowPayment")}</a></li>
                <li class="nav-item"><a href="#" class="nav-link">{t("transactionStatus")}</a></li>
                <li class="nav-item"><a href="#" class="nav-link">{t("verifyReceipt")}</a></li>
                <li class="nav-item"><a href="#" class="nav-link">{t("feedbackComplaint")}</a></li>
                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle" style={{ fontSize: fontSize }} href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    {t("applyRegistration")}
                  </a>
                  <ul class="dropdown-menu" style={{ fontSize: fontSize }} aria-labelledby="navbarDropdown">
                    <li><a class="dropdown-item" href="#">{t("nocIssuedVehicle")}</a></li>
                    <li><a class="dropdown-item" href="#">{t("temporaryRegisteredVehicle")}</a></li>
                  </ul>
                </li>
              </ul>
              <ul class="navbar-nav">
                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle" style={{ fontSize: fontSize }} href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    {t("administrativeUsers")}
                  </a>
                  <ul class="dropdown-menu" style={{ fontSize: fontSize }} aria-labelledby="navbarDropdown">
                    <li><a class="dropdown-item" href="#">{t("appointmentLogin")}</a></li>
                    <li><a class="dropdown-item" href="#">{t("helpDeskLogin")}</a></li>
                    <li><a class="dropdown-item" href="#">{t("rtoLoginConfiguration")}</a></li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <div class="container-fluid">
          <div class="row">
            <div class="col">
              <div class="card" style={{width: "18rem;", fontSize: fontSize}}>
                <p>{t("chooseServiceOption")}</p>
                <div class="card-body">
                  <div class="row mb-3">
                    <div class="col">
                      <p style={{ fontSize: fontSize, cursor: 'pointer' }}>{t("vehicleRegistrationNo")}</p>
                    </div>
                    <div class="col">
                      <p style={{ fontSize: fontSize, cursor: 'pointer' }}>{t("registeringAuthority")}</p>
                    </div>
                  </div>
                  <div class="mb-3">
                    <input type="email" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com" />
                  </div>
                  <div class="mb-3">
                    <select class="form-select" aria-label="Default select example" disabled>
                      <option selected>{t("selectState")}</option>
                      <option value="1">One</option>
                      <option value="2">Two</option>
                      <option value="3">Three</option>
                    </select>
                  </div>
                  <div class="mb-3">
                    <select class="form-select" aria-label="Default select example" disabled>
                      <option selected>{t("selectRTO")}</option>
                      <option value="1">One</option>
                      <option value="2">Two</option>
                      <option value="3">Three</option>
                    </select>
                  </div>
                  <div class="form-check mb-3">
                    <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
                    <label class="form-check-label" for="flexCheckDefault">
                      {t("acceptPolicy")}
                    </label>
                  </div>
                  <button class="btn btn-primary" type="submit">{t("proceed")}</button>
                </div>
              </div>
            </div>
            <div class="col">
              <div class="card" style={{width: "18rem;", fontSize: fontSize}}>
                <img src="https://vahan.parivahan.gov.in/vahanservice/vahan/javax.faces.resource/mobile-number-by-citizens.jpg?ln=images" class="img-fluid" alt="..." />
              </div>
            </div>
            <div class="col">
              <div class="card" style={{width: "18rem;", fontSize: fontSize}}>
                <div class="card-body">
                  <img src="https://vahan.parivahan.gov.in/vahanservice/vahan/javax.faces.resource/India_map_new.png?ln=images" class="img-fluid" alt="..." />
                </div>
              </div>
            </div>
          </div>
        </div>
        <footer className="footer-box">
          <div className="row">
            <div className="col">
              <img src="https://vahan.parivahan.gov.in/vahanservice/vahan/javax.faces.resource/nic-logo.png?ln=images" class="img-fluid" alt="..." />
            </div>
            <div className="col">
              <div className="footer-content">
                <p className="footer-version" style={{ fontSize: fontSize }}>
                  {t("footerVersion")}
                </p>

                <p className="footer-browser" style={{ fontSize: fontSize }}>
                  {t("bestViewed")}
                </p>

                <p className="footer-ministry" style={{ fontSize: fontSize }}>
                  {t("footerMinistry")}
                </p>

                <p className="footer-govt" style={{ fontSize: fontSize }}>
                  {t("footerGovernment")}
                </p>
              </div>
            </div>
            <div className="col">

            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

export default App
