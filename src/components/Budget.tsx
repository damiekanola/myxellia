"use client";
import React from "react";
import Image from "next/image";

import { useModal } from "@/context/ModalContext";

const Budget = () => {
  const { isBudgetModalOpen, closeBudgetModal } = useModal();

  if (!isBudgetModalOpen) return null;
  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
      onClick={closeBudgetModal}
    >
      <div className=" rounded-2xl w-full max-w-[430px] overflow-hidden">
        <div className=" bg-[#0C2841] border-b border-b-[#E4E4E7] h-[200px] px-5 pt-6 relative w-full">
          <Image
    src="/sketch.png"
    alt="sketch"
    className="w-full h-full object-contain"
    width={400}   // give some natural size
    height={200} 
  />
        </div>
        <div className=" bg-white px-10 py-6 space-y-5">
          <div className=" gap-3 flex items-center">
            <Image src={"/setting.svg"} alt="icon" width={24} height={24} />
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
            <Image src={"/trendup.svg"} alt="icon" width={24} height={24} />
            <div>
              <p className=" font-semibold">
                Track actuals vs budget in real time
              </p>
              <p className=" text-sm text-[#606060]">
                See how your community is performing against plan, month by
                month.
              </p>
            </div>
          </div>
          <div className=" gap-3 flex items-center">
            <Image src={"/adjust.svg"} alt="icon" width={24} height={24} />
            <div>
              <p className=" font-semibold">
                Adjust figures and forecast with ease
              </p>
              <p className=" text-sm text-[#606060]">
                Edit amounts, apply percentage changes, or roll forward last
                year’s data—all in one place.
              </p>
            </div>
          </div>

          <button className=" bg-black text-white flex items-center justify-center rounded-3xl py-3 px-28">
            Create Budget
          </button>
        </div>
      </div>
    </div>
  );
};

export default Budget;
