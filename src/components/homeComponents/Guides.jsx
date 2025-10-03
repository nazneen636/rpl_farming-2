import React from "react";
import Title from "../common/Title";
import GuideCard from "../common/GuideCard";
import g1 from "../../../public/g1.jpg";
const items = [
  {
    id: 1,
    img: g1,
    title: "Water Irrigation",
    content:
      "Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.",
  },
  {
    id: 2,
    img: g1,
    title: "Water Irrigation",
    content:
      "Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.",
  },
  {
    id: 3,
    img: g1,
    title: "Water Irrigation",
    content:
      "Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.",
  },
];

const Guides = () => {
  return (
    <div>
      <Title heading={"Farming Guides"} />
      <div className="grid grid-cols-1 md:grid-cols-3">
        {items?.map((item) => (
          <GuideCard
            title={item.title}
            img={item.img}
            content={item.content}
            showIcon={true}
          />
        ))}
      </div>
    </div>
  );
};

export default Guides;
