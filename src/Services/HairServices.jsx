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

// Banner
import HairBanner from "../Images/banners/hairbanners.png";

// Haircut service images (rename according to your real files)
import UniformLayers from "../Images/hairservices/uniform-layers.png";
import ButterflyCut from "../Images/hairservices/butterfly Cut.png";
import LongLayerCut from "../Images/hairservices/longlayershaircut.png";

import ChoppyLayers from "../Images/hairservices/Choppy-layer.png";
import FeatheredLayers from "../Images/hairservices/feathered-layers.png";
import FaceFramingLayers from "../Images/hairservices/Face-Framing.png";

import BlowDry from "../Images/hairservices/Blowdry.png";
import FringeCut from "../Images/hairservices/fringe hair cut 2.png";
import DryHaircut from "../Images/hairservices/dry hair cut  straight 1.png";

import DryUHaircut from "../Images/hairservices/dry U hair cut 2.png";
import DryVHaircut from "../Images/hairservices/dry V hair cut 1.png";
import BabyCut from "../Images/hairservices/babycut.png";
import { useNavigate } from "react-router-dom";

function HairServices() {
  const navigate = useNavigate();
  return (
    <div style={{ marginTop: "100px" }}>
      {/* Banner Section */}
      <section>
        <div className="bannerparent">
          <img
            src={HairBanner}
            alt="hair services banner"
            style={{ width: "100%", height: "70%" }}
          />
        </div>
      </section>

      <section className="">
        <h2 className="headingServices">Our Haircut Services</h2>

        {/* Row 1 */}
        <div className="containerD">
          <div className="cardF">
            <div className="contentD">
              <img src={UniformLayers} alt="uniform layers" />
              <p className="logo">UNIFORM LAYERS</p>
              <div className="hover_content">
                <div className="h6">£10</div>
                <p>Uniform layered haircut</p>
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
              <img src={ButterflyCut} alt="butterfly cut" />
              <p className="logo">BUTTERFLY CUT</p>
              <div className="hover_content">
                <div className="h6">£20</div>
                <p>Butterfly style haircut</p>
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
              <img src={LongLayerCut} alt="long layer cut" />
              <p className="logo">LONG LAYER CUT</p>
              <div className="hover_content">
                <div className="h6">£22</div>
                <p>Long layered haircut</p>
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

        {/* Row 2 */}
        <div className="containerD">
          <div className="cardF">
            <div className="contentD">
              <img src={ChoppyLayers} alt="choppy layers" />
              <p className="logo">CHOPPY LAYERS</p>
              <div className="hover_content">
                <div className="h6">£25</div>
                <p>Choppy textured layers</p>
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
              <img src={FeatheredLayers} alt="feathered layers" />
              <p className="logo">FEATHERED LAYERS</p>
              <div className="hover_content">
                <div className="h6">£15</div>
                <p>Soft feathered layers</p>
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
              <img src={FaceFramingLayers} alt="face framing layers" />
              <p className="logo">FACE-FRAMING LAYERS</p>
              <div className="hover_content">
                <div className="h6">£25</div>
                <p>Face-framing layered cut</p>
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

        {/* Row 3 */}
        <div className="containerD">
          <div className="cardF">
            <div className="contentD">
              <img src={BlowDry} alt="blow dry" />
              <p className="logo">BLOW DRY</p>
              <div className="hover_content">
                <div className="h6">£32</div>
                <p>Professional blow dry</p>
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
              <img src={FringeCut} alt="fringe cut" />
              <p className="logo">FRINGE CUT</p>
              <div className="hover_content">
                <div className="h6">£30</div>
                <p>Fringe / bangs trim</p>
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
              <img src={DryHaircut} alt="dry haircut" />
              <p className="logo">DRY HAIRCUT (STRAIGHT)</p>
              <div className="hover_content">
                <div className="h6">£30</div>
                <p>Simple dry straight cut</p>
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

        {/* Row 4 */}
        <div className="containerD">
          <div className="cardF">
            <div className="contentD">
              <img src={DryUHaircut} alt="dry u haircut" />
              <p className="logo">DRY ‘U’ HAIRCUT</p>
              <div className="hover_content">
                <div className="h6">£28</div>
                <p>U-shaped dry haircut</p>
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
              <img src={DryVHaircut} alt="dry v haircut" />
              <p className="logo">DRY ‘V’ HAIRCUT</p>
              <div className="hover_content">
                <div className="h6">£15</div>
                <p>V-shaped dry haircut</p>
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
              <img src={BabyCut} alt="baby cut" />
              <p className="logo">BABY CUT</p>
              <div className="hover_content">
                <div className="h6">£20</div>
                <p>Kids / baby haircut</p>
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

export default HairServices;
