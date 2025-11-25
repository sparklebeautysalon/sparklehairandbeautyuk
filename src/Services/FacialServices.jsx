import React from "react";
import FacialbannerOne from "../Images/banners/facialbanner.png";
//import FacialbannerTwo from "../Images/banners/facialbanner2.png";
import ExpressMini from "../Images/facials/expressminifacial 1.png";
import GoldFacial from "../Images/facials/goldfacial2.png";
import DiamondFacial from "../Images/facials/relax facial 2.png";
import Relaxing from "../Images/facials/relax facial 1.png";
import Luxzaryfacial from "../Images/facials/luxuryfacial1.png";
import VitaminC from "../Images/facials/VitaminCfacials 2.png";
import OxyFacial from "../Images/facials/OxyFacial1.png";
import FaceBleach from "../Images/facials/facebleaching.png";
import "./FacialsServices.css";

function FacialServices() {
  return (
    <div className="" style={{ marginTop: "100px" }}>
      <section>
        <div className="bannerparent">
          <img
            src={FacialbannerOne}
            alt="facialbanner"
            style={{ width: "100%", height: "70%" }}
          />
        </div>
      </section>
      <section className="">
        <h2 className="headingServices">Our Facial Services</h2>
        <div className="containerD">
          <div className="cardF">
            <div className="contentD">
              <img src={ExpressMini} alt="" />
              <p className="logo">EXPRESS MINI FACIAL</p>
              <div className="hover_content">
                <div className="h6">Approx 20 mins &amp; £22</div>
                <p>(inc. cleanse, tone, mask & moisturiser)</p>
                <button className="buttonCommon buttonCommonClr">Avail Now</button>
              </div>
            </div>
          </div>
          <div className="cardF">
            <div className="contentD">
              <img src={GoldFacial} alt="" />
              <p className="logo">GOLD FACIAL</p>
              <div className="hover_content">
                <div className="h6">Approx 30 mins &amp; £22</div>
                <p>
                  (inc. cleanse, exfoliation, steam, extraction, massage, mask &
                  moisturiser)
                </p>
                <button className="buttonCommon buttonCommonClr">Avail Now</button>
              </div>
            </div>
          </div>
          <div className="cardF">
            <div className="contentD">
              <img src={DiamondFacial} alt="" />
              <p className="logo">DIAMOND FACIAL</p>
              <div className="hover_content">
                <div className="h6">(Approx 45 mins) &amp; £35</div>
                <p>
                  (inc. cleanse, exfoliation, steam, extraction, massage, toner,
                  mask & moisturiser)
                </p>
                <button className="buttonCommon buttonCommonClr">Avail Now</button>
              </div>
            </div>
          </div>
        </div>
        <div className="containerD">
          <div className="cardF">
            <div className="contentD">
              <img src={Relaxing} alt="" />
              <p className="logo">RELAXING FACIAL</p>
              <div className="hover_content">
                <div className="h6">(Approx 45 mins) &amp; £32</div>
                <p>
                  (inc. cleanse, exfoliation, steam, extraction, massage, toner,
                  mask & moisturiser)
                </p>
                <button className="buttonCommon buttonCommonClr">Avail Now</button>
              </div>
            </div>
          </div>
          <div className="cardF">
            <div className="contentD">
              <img src={Luxzaryfacial} alt="" />
              <p className="logo">LUXURY FACIAL</p>
              <div className="hover_content">
                <div className="h6">1hr &amp; £42</div>
                <p>
                  (inc. cleanse, exfoliation, steam, extraction, massage, toner,
                  mask, moisturiser & serum. face bleach included but optional)
                </p>
                <button className="buttonCommon buttonCommonClr">Avail Now</button>
              </div>
            </div>
          </div>
          <div className="cardF">
            <div className="contentD">
              <img src={VitaminC} alt="" />
              <p className="logo">VITAMIN C FACIAL</p>
              <div className="hover_content">
                <div className="h6">Approx 30 min &amp; £40</div>
                <p>
                  (inc. cleanse, exfoliation, steam, extraction, massage, toner,
                  mask & serum)
                </p>
                <button className="buttonCommon buttonCommonClr">Avail Now</button>
              </div>
            </div>
          </div>
        </div>
        <div className="containerD">
          <div className="cardF">
            <div className="contentD">
              <img src={OxyFacial} alt="" />
              <p className="logo">Oxy FACIAL</p>
              <div className="hover_content">
                <div className="h6">Approx 20 mins &amp; £45</div>
                <p>
                  (inc. cleanse, exfoliation, steam, extraction, massage, toner,
                  mask & serum)
                </p>
                <button className="buttonCommon buttonCommonClr">Avail Now</button>
              </div>
            </div>
          </div>
          <div className="cardF">
            <div className="contentD">
              <img src={FaceBleach} alt="" />
              <p className="logo">FACE BLEACH</p>
              <div className="hover_content">
                <div className="h6">Approx 15 mins &amp; £15</div>
                <p>(inc. bleach, cleanse & moisturiser)</p>
                <button className="buttonCommon buttonCommonClr">Avail Now</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default FacialServices;
