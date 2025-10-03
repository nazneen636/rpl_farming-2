import React from "react";
import g1 from "../../../public/rice.jpg";
import Title from "../common/Title";
import GuideCard from "../common/GuideCard";
const items = [
  {
    id: 1,
    img: g1,
    title: "Rice",
    badge: "Grain",
    varieties: "Jasmine, Aman, Aush",
    soil: "Clay loam",
    season: "Autumn",
  },
  {
    id: 2,
    img: g1,
    title: "Rice",
    badge: "Grain",
    varieties: "Jasmine, Aman, Aush",
    soil: "Clay loam",
    season: "Autumn",
  },
  {
    id: 3,
    img: g1,
    title: "Rice",
    badge: "Grain",
    varieties: "Jasmine, Aman, Aush",
    soil: "Clay loam",
    season: "Autumn",
  },
];
const Crop = () => {
  return (
    <div>
      <Title heading={"Crop details"} />
      <div className="grid grid-cols-1 md:grid-cols-3">
        {items?.map((item) => (
          <div className="" key={item.id}>
            <GuideCard
              title={item.title}
              img={item.img}
              badge={item.badge}
              varieties={item.varieties}
              soil={item.soil}
              season={item.season}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Crop;
