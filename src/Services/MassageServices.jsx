import React from "react";
import "./FacialsServices.css";

// src/Components/MassageServices.jsx

// Banner
import MassageBanner from "../Images/banners/massagebanner.png";

// Massage Images (update names as per your folder)
import IndianHeadMassage from "../Images/massages/headmessage3.png";
import { useNavigate } from "react-router-dom";

function MassageServices() {
    const navigate = useNavigate();
  return (
    <div style={{ marginTop: "100px" }}>
      {/* Banner Section */}
      <section>
        <div className="bannerparent">
          <img
            src={MassageBanner}
            alt="massage services banner"
            style={{ width: "100%", height: "70%" }}
          />
        </div>
      </section>

      <section className="">
        <h2 className="headingServices">Our Massage Services</h2>

        {/* Row 1 */}
        <div className="containerD">
          <div className="cardF">
            <div className="contentD">
              <img src={IndianHeadMassage} alt="Indian head massage" />
              <p className="logo">INDIAN HEAD MASSAGE</p>
              <div className="hover_content">
                <div className="h6">£22</div>
                <p>Traditional relaxing Indian head massage</p>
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

export default MassageServices;
