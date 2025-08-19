"use client";
import Image from "next/image";
import { useState } from "react";
import { useModal } from "@/context/ModalContext";
import Profile from "./Profile";

const navItems = [
  { label: "Dashboard", icon: "/homee.svg" },
  { label: "Listings", icon: "/listings.svg" },
  { label: "Users", icon: "/profile.svg" },
  { label: "Request", icon: "/request.svg" },
  { label: "Applications", icon: "/applications.svg" },
];

const Navbar = () => {
  const { openBudgetModal, openCalendar } = useModal();
  const [selectedNav, setSelectedNav] = useState("Dashboard");
  const [profileVisible, setProfileVisible] = useState(false);

  return (
    <div className="">
      <div className=" bg-[#191919]">
        <div className="mx-auto w-[90%] py-7 flex items-center justify-between relative">
          <div className=" relative w-36 h-6 ">
            <Image src={"/myxellia.svg"} alt="logo" fill />
          </div>
          <div className=" flex gap-5 items-center">
            <div className=" flex gap-6 items-center">
              <Image
                src={"/notification.svg"}
                alt="not"
                width={25}
                height={25}
              />
              <Image
                src={"/budget.svg"}
                alt="not"
                width={25}
                height={25}
                onClick={openBudgetModal}
              />
              <Image
                src={"/calendar.svg"}
                alt="not"
                width={26}
                height={26}
                onClick={openCalendar}
              />
              <Image src={"/notif.svg"} alt="not" width={26} height={26} />
            </div>
            <div
              className=" border-2 border-transparent hover:border-[#F4F4F5] rounded-full"
              onMouseEnter={() => setProfileVisible(true)}
              onMouseLeave={() => setProfileVisible(false)}
            >
              <Image src={"/Avatar.svg"} alt="not" width={38} height={38} />
            </div>
          </div>
          {profileVisible && <Profile />}
        </div>
      </div>

      <div className=" bg-white ">
        <div className="mx-auto w-[90%] py-4 flex items-center justify-between border-b border-b-[#F4F4F5]">
          {navItems.map((item) => (
            <div
              key={item.label}
              className={`flex items-center gap-2  px-6 py-2 rounded-lg ${
                selectedNav == item.label ? "bg-[#F4F4F5]" : " "
              }`}
              onClick={() => setSelectedNav(item.label)}
            >
              <Image src={item.icon} alt={item.label} width={20} height={20} />
              <p className=" text-sm">{item.label}</p>
            </div>
          ))}

          <div className=" rounded-2xl overflow-hidden border border-[#E4E4E4] px-4 py-3 bg-[#F5F5F5] flex items-center gap-2">
            <Image src={"/search.svg"} width={24} height={24} alt="search" />
            <input
              type="text"
              name=""
              id=""
              placeholder="Search listings, users here..."
              className=" placeholder:text-sm active:outline-none outline-none focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
