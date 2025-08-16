import React from "react";

const Inflow = ({label, amount, text}) => {
  return (
    <div className=" border border-[#E4E4E4] rounded-xl px-4 py-3">
      <p style={{ color: text }} className={`text-xl font-semibold `}>₦{amount}</p>
      <div className=" flex items-center gap-2 mt-2">
        <p className=" font-medium text-sm">{label}</p>
        <div className=" flex items-center">
          <p className=" text-[#12B76A] text-sm">2.5%</p>
        </div>
      </div>
    </div>
  );
};

export default Inflow;
