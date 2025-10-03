import React from "react";
import { Link } from "react-router";
const items = [
  {
    id: 1,
    label: "Home",
    path: "/",
  },
  {
    id: 1,
    label: "Farming Guides",
    path: "/guides",
  },
  {
    id: 1,
    label: "Crop Details",
    path: "/crop",
  },
  {
    id: 1,
    label: "Pest Control",
    path: "/pest",
  },
  {
    id: 1,
    label: "Contact",
    path: "/contact",
  },
];
const Nav = () => {
  return (
    <div>
      <nav class="bg-white border-gray-200 dark:bg-gray-900 shadow-md ">
        <div class="container flex flex-wrap items-center justify-between mx-auto p-4">
          <a href="https://flowbite.com/" class="flex items-center space-x-3 ">
            <span class="self-center text-2xl text-green font-semibold whitespace-nowrap dark:text-white">
              Agrihub
            </span>
          </a>
          <button
            type="button"
            class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
          >
            <span class="sr-only">Open main menu</span>
            <svg
              class="w-5 h-5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>
          <div class="hidden w-full md:block md:w-auto" id="navbar-default">
            <ul class="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
              {items?.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    class="block py-2 px-3 text-green bg-blue-700 rounded-sm md:bg-transparent  md:p-0 dark:text-white md:dark:text-blue-500"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Nav;
