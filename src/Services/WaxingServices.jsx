// src/Components/WaxingServices.jsx
import React from "react";
// import "./FacialsServices.css";

// Banner
import WaxingBanner from "../Images/banners/waxingbanner.png";

// Body / face images (use your real images or placeholders)
import EyebrowsImg from "../Images/Waxing/eyebrows waxing 1.png";
import UpperLowerLipImg from "../Images/Waxing/upper_ lower lip waxing 2.png";
import BetweenBrowsImg from "../Images/Waxing/between brows waxing 2.png";
import NostrilsImg from "../Images/Waxing/nostrils  waxing 1.png";
import NoseOutsideImg from "../Images/Waxing/nose waxing 1.png";
import ForeheadImg from "../Images/Waxing/forehead waxing  1.png";
import ChinImg from "../Images/Waxing/chin waxing 1.png";

import SideBurnsImg from "../Images/Waxing/side-burns.png";
// nhi mila
import SidesImg from "../Images/Waxing/sides.png";
// nhi mila
import NeckFrontImg from "../Images/Waxing/neck waxing 1.png";
import EarLobesImg from "../Images/Waxing/ear lobes waxing 1.png";

import FullFaceImg from "../Images/Waxing/full face waxing  1.png";

import FullArmsWithUnderImg from "../Images/Waxing/Full Arms Excludeing underarms 2.png";

import FullArmsNoUnderImg from "../Images/Waxing/Full Arms includeing underarms 2.png";

import HalfArmsImg from "../Images/Waxing/half arms waxing 1.png";

import UnderArmsImg from "../Images/Waxing/under arms waxing  1.png";

import ShouldersImg from "../Images/Waxing/sholderwaxing.png";
// nhi hai
import ChestImg from "../Images/Waxing/chest wax 2.png";

import StomachImg from "../Images/Waxing/stomach wwax 2.png";

import NavalImg from "../Images/Waxing/navalwaxing.png";
// nhi hai

import ToesImg from "../Images/Waxing/toes waxing 1.png";

import FullBackImg from "../Images/Waxing/Full Back waxing 1.png";

import BikiniImg from "../Images/Waxing/bikini waxing 1.png";

import BrazilianImg from "../Images/Waxing/brazilian waxing 1.png";

import BollywoodImg from "../Images/Waxing/bollywood.png";
// nhi hai
import ButtocksImg from "../Images/Waxing/buttcks.png";
// nhi hai
import FullLegsImg from "../Images/Waxing/full legs wax 2.png";

import LowerHalfLegsImg from "../Images/Waxing/lower legs waxing 2.png";

import UpperHalfLegsImg from "../Images/Waxing/upper legs waxing.png";

import FullBodyImg from "../Images/Waxing/Full body waxing 1.png";

const waxingItems = [
  // row 1
  { title: "EYEBROWS", price: 5, img: EyebrowsImg, desc: "Eyebrow waxing" },
  {
    title: "UPPER / LOWER LIP",
    price: 4,
    img: UpperLowerLipImg,
    desc: "Upper or lower lip wax",
  },
  {
    title: "BETWEEN BROWS",
    price: 2,
    img: BetweenBrowsImg,
    desc: "Between eyebrows wax",
  },

  // row 2
  {
    title: "NOSTRILS (INSIDE NOSE)",
    price: 7,
    img: NostrilsImg,
    desc: "Inside nose nostril wax",
  },
  {
    title: "NOSE (OUTSIDE NOSE)",
    price: 2,
    img: NoseOutsideImg,
    desc: "Outside nose wax",
  },
  { title: "FOREHEAD", price: 4, img: ForeheadImg, desc: "Forehead waxing" },

  // row 3
  { title: "CHIN", price: 4, img: ChinImg, desc: "Chin waxing" },
  {
    title: "SIDE BURNS",
    price: 4,
    img: SideBurnsImg,
    desc: "Sideburns waxing",
  },
  { title: "SIDES", price: 8, img: SidesImg, desc: "Sides of face waxing" },

  // row 4
  {
    title: "NECK (FRONT)",
    price: 7,
    img: NeckFrontImg,
    desc: "Front neck waxing",
  },
  { title: "EAR LOBES", price: 5, img: EarLobesImg, desc: "Ear lobe wax" },
  {
    title: "FULL FACE (EXCLUDING NECK)",
    price: 20,
    img: FullFaceImg,
    desc: "Full face wax without neck",
  },

  // row 5
  {
    title: "FULL ARMS (INCLUDING UNDERARMS)",
    price: 20,
    img: FullArmsWithUnderImg,
    desc: "Full arms plus underarms",
  },
  {
    title: "FULL ARMS (EXCLUDING UNDERARMS)",
    price: 18,
    img: FullArmsNoUnderImg,
    desc: "Full arms without underarms",
  },
  { title: "HALF ARMS", price: 12, img: HalfArmsImg, desc: "Half arm waxing" },

  // row 6
  { title: "UNDER ARMS", price: 7, img: UnderArmsImg, desc: "Underarm waxing" },
  { title: "SHOULDERS", price: 8, img: ShouldersImg, desc: "Shoulder waxing" },
  { title: "CHEST", price: 10, img: ChestImg, desc: "Chest waxing" },

  // row 7
  { title: "STOMACH", price: 6, img: StomachImg, desc: "Stomach waxing" },
  { title: "NAVAL", price: 4, img: NavalImg, desc: "Navel area wax" },
  { title: "TOES", price: 5, img: ToesImg, desc: "Toe waxing" },

  // row 8
  { title: "FULL BACK", price: 16, img: FullBackImg, desc: "Full back waxing" },
  { title: "BIKINI", price: 12, img: BikiniImg, desc: "Standard bikini wax" },
  {
    title: "BRAZILIAN",
    price: 17,
    img: BrazilianImg,
    desc: "Brazilian waxing",
  },

  // row 9
  {
    title: "BOLLYWOOD",
    price: 22,
    img: BollywoodImg,
    desc: "Bollywood bikini style wax",
  },
  { title: "BUTTOCKS", price: 8, img: ButtocksImg, desc: "Buttocks waxing" },
  { title: "FULL LEGS", price: 20, img: FullLegsImg, desc: "Full leg waxing" },

  // row 10
  {
    title: "LOWER HALF LEGS",
    price: 12,
    img: LowerHalfLegsImg,
    desc: "Lower half leg waxing",
  },
  {
    title: "UPPER HALF LEGS",
    price: 14,
    img: UpperHalfLegsImg,
    desc: "Upper half leg waxing",
  },
  {
    title: "FULL BODY",
    price: 70,
    img: FullBodyImg,
    desc: "Complete full body wax",
  },
];

function WaxingServices() {
  // compute total programmatically (keeps in sync if you edit prices)
  const total = waxingItems.reduce((acc, it) => acc + (it.price || 0), 0);

  // render 3-column rows using chunking by 3 to match your grid
  const rows = [];
  for (let i = 0; i < waxingItems.length; i += 3) {
    rows.push(waxingItems.slice(i, i + 3));
  }

  return (
    <div style={{ marginTop: "100px" }}>
      {/* Banner section */}
      <section>
        <div className="bannerparent">
          <img
            src={WaxingBanner}
            alt="waxing banner"
            style={{ width: "100%", height: "70%" }}
          />
        </div>
      </section>

      <section>
        <h2 className="headingServices">Our Waxing Services</h2>

        {rows.map((row, rowIndex) => (
          <div className="containerD" key={`row-${rowIndex}`}>
            {row.map((item, i) => (
              <div className="cardF" key={item.title}>
                <div className="contentD">
                  {/* If you don't have images for some items yet, keep <img> and point to a placeholder */}
                  {item.img && <img src={item.img} alt={item.title} />}
                  <p className="logo">{item.title}</p>
                  <div className="hover_content">
                    <div className="h6">{`£${item.price}`}</div>
                    <p>{item.desc}</p>
                    <button className="buttonCommon buttonCommonClr">
                      Avail Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {/* if row has less than 3 items, keep layout consistent by not breaking structure */}
          </div>
        ))}
      </section>
    </div>
  );
}

export default WaxingServices;
