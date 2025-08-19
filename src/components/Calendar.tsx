"use client";

import React from "react";
import Image from "next/image";

import { useModal } from "@/context/ModalContext";

// interface CalendarProps {
//   isOpen: boolean;
//   setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
// }

const Calendar= ({ }) => {

  const { isCalendarOpen, closeCalendar } = useModal();

  if (!isCalendarOpen) return null;
  
  return (
    <div
      className={`absolute right-0 top-[95px] h-screen w-1/3 bg-gddefault text-white shadow-md z-50 transform transition-transform duration-300 ${
        isCalendarOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className=" flex items-center justify-between px-5 py-3.5 bg-[#171717]">
        <div className=" flex items-center gap-2">
          <Image src={"/right.svg"} alt="icon" width={24} height={24} />

          <p className=" font-semibold text-white">Calendar</p>
        </div>
        <Image
          src={"/close.svg"}
          alt="icon"
          width={24}
          height={24}
          onClick={closeCalendar}
        />
      </div>
      <div className=" px-6 pt-4 bg-[#0D0D0D] h-[calc(100vh-56px)] flex flex-col">
        <div className=" flex items-center justify-center gap-5 pb-6">
          <Image src={"/arrow-left.svg"} alt="icon" width={24} height={24} />
          <p className=" font-semibold text-white">
            November 2023
          </p>
          <Image src={"/arrow-right.svg"} alt="icon" width={24} height={24} />
        </div>
        <div className=" relative w-full flex-1">
          <Image
            src={"/Cale.svg"}
            alt="calendar"
            fill
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default Calendar;
