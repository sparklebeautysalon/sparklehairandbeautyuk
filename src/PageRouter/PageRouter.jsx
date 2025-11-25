import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePagetwo from "../Components/NabBarLinks/Homepagetwo";
import Footer from "../Components/Navigation/Footer";
import Navbartwo from "../Components/Navigation/Navbartwo";
import HairServices from "../Services/HairServices";
import FacialServices from "../Services/FacialServices";
import ThreadingServices from "../Services/ThreadingServices";
import TintingServices from "../Services/TintingServices";
import MassageServices from "../Services/MassageServices";
import WaxingServices from "../Services/WaxingServices";
import AboutUspage from "../Components/Aboutus/AboutUspage";
import ContactUsPage from "../Components/NabBarLinks/ContactUsPage";
import CommonServices from "../Services/CommonServices";

function PageRouter() {
  return (
    <Router>
      <Navbartwo />
      <Routes>
        <Route path="/" element={<HomePagetwo />} />
        <Route path="/aboutus" element={<AboutUspage />} />
        <Route path="/ContactUs" element={<ContactUsPage />} />
        <Route path="/services/hair-services" element={<HairServices />} />
        <Route path="/services/facial-services" element={<FacialServices />} />
        <Route path="/services/waxing-services" element={<WaxingServices />} />
        {/* <Route path="/Booking" element={<Booking />} /> */}
        <Route
          path="/services/threading-services"
          element={<ThreadingServices />}
        />
        <Route path="/services" element={<CommonServices />} />
        <Route
          path="/services/tinting-services"
          element={<TintingServices />}
        />
        <Route
          path="/services/massage-services"
          element={<MassageServices />}
        />
      </Routes>
      <Footer />
    </Router>
  );
}

export default PageRouter;
