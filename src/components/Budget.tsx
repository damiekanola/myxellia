import React from "react";
import Image from "next/image";

const Budget = () => {
  return (
    <div className=" rounded-md">
      <div className=" bg-white px-10 py-6">
        <div className=" gap-3 flex items-center">
          <Image src={"/adjust.svg"} alt="icon" width={24} height={24} />
          <div>
            <p className=" font-semibold">
              Set up annual budgets by account category
            </p>
            <p className=" text-sm text-[#606060]">
              Allocate funds across income and expense lines with full
              visibility.
            </p>
          </div>
        </div>
        <div className=" gap-3 flex items-center">
          <Image src={"/adjust.svg"} alt="icon" width={24} height={24} />
          <div>
            <p className=" font-semibold">
              Set up annual budgets by account category
            </p>
            <p className=" text-sm text-[#606060]">
              Allocate funds across income and expense lines with full
              visibility.
            </p>
          </div>
        </div>
        <div className=" gap-3 flex items-center">
          <Image src={"/adjust.svg"} alt="icon" width={24} height={24} />
          <div>
            <p className=" font-semibold">
              Set up annual budgets by account category
            </p>
            <p className=" text-sm text-[#606060]">
              Allocate funds across income and expense lines with full
              visibility.
            </p>
          </div>
              </div>
              
              <button className=" bg-black text-white flex items-center justify-center rounded-3xl py-3 px-28">Create Budget</button>
      </div>
    </div>
  );
};

export default Budget;
