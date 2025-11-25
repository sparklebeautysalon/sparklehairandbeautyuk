import React from "react";
import TintingBanner from "../Images/banners/TintingServce.png";

import EyebrowTintImg from "../Images/Tinting/EyebrowsTinting1.png";
import EyelashTintImg from "../Images/Tinting/eyelashesTinting3.png";
import LashLiftImg from "../Images/Tinting/eyelashesTinting2.png";

import "./FacialsServices.css";
import { useNavigate } from "react-router-dom";

function TintingServices() {
    const navigate = useNavigate();
  return (
    <div style={{ marginTop: "100px" }}>
      {/* Banner */}
      <section>
        <div className="bannerparent">
          <img
            src={TintingBanner}
            alt="tinting banner"
            style={{ width: "100%", height: "70%" }}
          />
        </div>
      </section>

      <section>
        <h2 className="headingServices">Our Tinting Services</h2>

        <div className="containerD">
          <div className="cardF">
            <div className="contentD">
              <img src={EyebrowTintImg} alt="eyebrow tint" />
              <p className="logo">EYEBROW TINT</p>
              <div className="hover_content">
                <div className="h6">£8</div>
                <p>Eyebrow tint (3–4 mins)</p>
                <button
                  className="buttonCommon buttonCommonClr"
                  onClick={() => {
                    navigate("/contactus");
                  }}>
                  Avail Now
                </button>
              </div>
            </div>
          </div>

          <div className="cardF">
            <div className="contentD">
              <img src={EyelashTintImg} alt="eyelash tint" />
              <p className="logo">EYELASH TINT</p>
              <div className="hover_content">
                <div className="h6">£12</div>
                <p>Eyelash tint (7–8 mins)</p>
                <button
                  className="buttonCommon buttonCommonClr"
                  onClick={() => {
                    navigate("/contactus");
                  }}>
                  Avail Now
                </button>
              </div>
            </div>
          </div>

          <div className="cardF">
            <div className="contentD">
              <img src={LashLiftImg} alt="lash lift" />
              <p className="logo">LASH LIFT (INC. TINT)</p>
              <div className="hover_content">
                <div className="h6">£28</div>
                <p>Lash lift with tint included</p>
                <button
                  className="buttonCommon buttonCommonClr"
                  onClick={() => {
                    navigate("/contactus");
                  }}>
                  Avail Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default TintingServices;
