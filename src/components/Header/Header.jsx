import React from "react";
import { Link } from "react-router";
import Logo from "../Logo/Logo";
import Badge from "@mui/material/Badge";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import { FiHeart, FiShoppingCart } from "react-icons/fi";
import { MdOutlineCompareArrows } from "react-icons/md";

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: -3,
    top: 13,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: "0 4px",
  },
}));

export const Header = () => {
  return (
    <header className="">
      <div className="top-strip py-2 border-t-1 border-b-1 border-gray-300 ">
        <div className="container ">
          <div className="flex items-center justify-between">
            <div className="col1 w-[50%]">
              <p className="text-[12px] font-[400]">
                Get up to 50% off on selected items
              </p>
            </div>

            <div className="col2 flex items-center justify-end">
              <ul className="text-[12px] flex items-center gap-3">
                <li className="list-none">
                  <Link className="link font-[400]" to="/help">
                    Help
                  </Link>
                </li>
                <li className="list-none">
                  <Link className="link font-[400]" to="/order-tracking">
                    Order Tracking
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="header">
        <div className="container flex items-center justify-between">
          <div className="col1 w-[25%]">
            <Logo></Logo>
          </div>

          <div className="col2 w-[45%] space-x-2 flex items-center justify-end">
            <label className="input">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </g>
              </svg>
              <input type="search" required placeholder="Search" />
            </label>
            <button className="btn btn-primary">Search</button>
          </div>
          <div className="col3 w-[30%] pl-7">
            <ul className="flex justify-center items-center gap-8">
   <div className="">
               <li>
                <Link className="" to={"/login"}>
                  Login
                </Link>{" "}
                |
                <Link className="" to={"/register"}>
                  {" "}
                  Register 
                </Link>
              </li>
   </div>
              

<div className="flex items-center gap-3">
                <li>
                <IconButton aria-label="cart">
                  <StyledBadge badgeContent={4} color="secondary">
                    <MdOutlineCompareArrows />
                  </StyledBadge>
                </IconButton>
              </li>
              <li>
                <IconButton aria-label="cart">
                  <StyledBadge badgeContent={4} color="secondary">
                    <FiHeart />
                  </StyledBadge>
                </IconButton>
              </li>
              <li>
                <IconButton aria-label="cart">
                  <StyledBadge badgeContent={4} color="secondary">
                    <FiShoppingCart></FiShoppingCart>
                  </StyledBadge>
                </IconButton>
              </li>
</div>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};
