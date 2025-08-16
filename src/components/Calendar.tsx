import React from "react";
import Image from "next/image";

const Calendar = () => {
  return (
    <div>
      <div className=" flex items-center justify-between px-5 py-3.5 bg-[#171717]">
        <div className=" flex items-center gap-2">
          <Image src={"/right.svg"} alt="icon" width={24} height={24} />

          <p className=" font-semibold text-white">Calendar</p>
        </div>
        <Image src={"/close.svg"} alt="icon" width={24} height={24} />
      </div>
    </div>
  );
};

export default Calendar;
