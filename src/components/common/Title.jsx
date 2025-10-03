import React from "react";

const Title = ({
  subHeading = "Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.",
  heading,
}) => {
  return (
    <div className=" flex items-center justify-center flex-col gap-5 pt-20 pb-10">
      <h1 className="text-4xl font-semibold text-center max-w-[500px] text-green">
        {heading}
      </h1>
      <p className="text-base opacity-80 text-center max-w-[500px]">
        {subHeading}
      </p>
    </div>
  );
};

export default Title;
