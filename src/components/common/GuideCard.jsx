import React from "react";
import Btn from "./Btn";
import { MdOutlineDesignServices } from "react-icons/md";

const GuideCard = ({
  title,
  content,
  img,
  base = "",
  soil = "",
  varieties = "",
  season = "",
  showBtn = false,
  showIcon = false,
  badge = "",
}) => {
  return (
    <div>
      <div class="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
        <a href="#">
          <img
            class="rounded-t-lg"
            className="h-[250px] w-full object-cover"
            src={img}
            alt=""
          />
        </a>
        <div class="p-5">
          <div className="flex gap-4 items-center mb-1">
            {" "}
            {showIcon && (
              <div className="h-8 w-8 rounded-full bg-green-700 flex items-center justify-center text-white">
                <MdOutlineDesignServices />
              </div>
            )}
            <a href="#">
              <h5 class=" text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                {title}
              </h5>
            </a>
          </div>
          <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">
            {badge}
          </p>
          <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">
            {content}
          </p>
          <div className="flex flex-col gap-1">
            <p class=" font-normal text-gray-700 dark:text-gray-400">
              <span className="font-bold">Varieties: </span>
              {varieties}
            </p>
            <p class=" font-normal text-gray-700 dark:text-gray-400">
              <span className="font-bold">Soil: </span>
              {soil}
            </p>
            <p class=" font-normal text-gray-700 dark:text-gray-400">
              <span className="font-bold">Season: </span>
              {season}
            </p>
          </div>
          {showBtn && <Btn btnText={`Read More`} />}
        </div>
      </div>
    </div>
  );
};

export default GuideCard;
