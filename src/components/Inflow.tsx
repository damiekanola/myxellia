import React from "react";

const Inflow = () => {
  return (
    <div className=" border border-[#E4E4E4] rounded-xl px-4 py-3">
      <p className=" text-xl font-semibold">120,000,000.00</p>
      <div className=" flex items-center gap-2 mt-2">
        <p className=" font-medium text-sm">Total Inflow</p>
        <div className=" flex items-center">
          <p className=" text-[#12B76A] text-sm">2.5%</p>
        </div>
      </div>
    </div>
  );
};

export default Inflow;
