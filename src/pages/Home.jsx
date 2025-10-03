import React from "react";
import Guides from "../components/homeComponents/Guides";
import Crop from "../components/homeComponents/Crop";
import Pest from "../components/homeComponents/Pest";
import Banner from "../components/homeComponents/Banner";
import Contact from "../components/homeComponents/Contact";

const Home = () => {
  return (
    <div>
      <Banner />
      <div className="container">
        <Guides />
        <Crop />
        <Pest />
        <Contact />
      </div>
    </div>
  );
};

export default Home;
