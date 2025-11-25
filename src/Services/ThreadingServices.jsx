import React from "react";
import ThreadingBanner from "../Images/banners/threadingbanner.png";

// change these imports according to your real images
import EyebrowImg from "../Images/Threading/Eyebrowthreading3.png";
import UpperLowerLipImg from "../Images/Threading/upper lip threading.png";
import ChinImg from "../Images/Threading/9.png";
import FullFaceImg from "../Images/Threading/face threading 1.png";

// import "./FacialsServices.css";

// Threading images (replace with your real files)

import ForeheadImg from "../Images/Threading/between brows 1.png";
import SidesImg from "../Images/Threading/sides threading 1.png";
import NeckImg from "../Images/Threading/face threading 1.png";
import BetweenBrowsImg from "../Images/Threading/between brows 1.png";
import { useNavigate } from "react-router-dom";

function ThreadingServices() {
    const navigate = useNavigate();
  return (
    <div style={{ marginTop: "100px" }}>
      {/* Banner */}
      <section>
        <div className="bannerparent">
          <img
            src={ThreadingBanner}
            alt="threading banner"
            style={{ width: "100%", height: "70%" }}
          />
        </div>
      </section>

      <section>
        <h2 className="headingServices">Our Threading Services</h2>

        <div className="containerD">
          <div className="cardF">
            <div className="contentD">
              <img src={EyebrowImg} alt="eyebrow threading" />
              <p className="logo">EYEBROW</p>
              <div className="hover_content">
                <div className="h6">£5</div>
                <p>Eyebrow threading</p>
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
              <img src={UpperLowerLipImg} alt="upper lower lip" />
              <p className="logo">UPPER / LOWER LIP</p>
              <div className="hover_content">
                <div className="h6">£4</div>
                <p>Upper or lower lip threading</p>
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
              <img src={ForeheadImg} alt="forehead threading" />
              <p className="logo">FOREHEAD</p>
              <div className="hover_content">
                <div className="h6">£4</div>
                <p>Forehead threading</p>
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

        <div className="containerD" style={{ marginTop: 12 }}>
          <div className="cardF">
            <div className="contentD">
              <img src={ChinImg} alt="chin threading" />
              <p className="logo">CHIN</p>
              <div className="hover_content">
                <div className="h6">£4</div>
                <p>Chin threading</p>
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
              <img src={SidesImg} alt="sides threading" />
              <p className="logo">SIDES</p>
              <div className="hover_content">
                <div className="h6">£8</div>
                <p>Sides of face threading</p>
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
              <img src={NeckImg} alt="neck threading" />
              <p className="logo">NECK</p>
              <div className="hover_content">
                <div className="h6">£7</div>
                <p>Neck threading</p>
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

        <div className="containerD" style={{ marginTop: 12 }}>
          <div className="cardF">
            <div className="contentD">
              <img src={BetweenBrowsImg} alt="between brows" />
              <p className="logo">BETWEEN BROWS</p>
              <div className="hover_content">
                <div className="h6">£2</div>
                <p>Between eyebrows clean up</p>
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
              <img src={FullFaceImg} alt="full face threading" />
              <p className="logo">FULL FACE</p>
              <div className="hover_content">
                <div className="h6">£20</div>
                <p>Full face threading</p>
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

export default ThreadingServices;
