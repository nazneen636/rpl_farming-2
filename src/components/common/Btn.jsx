import React from "react";
import { Link } from "react-router";

const Btn = ({ btnText, cla }) => {
  return (
    <div>
      {" "}
      <Link
        to="/"
        className={`py-2 px-5 rounded-md bg-green text-white font-medium text-lg`}
      >
        {btnText}
      </Link>
    </div>
  );
};

export default Btn;
