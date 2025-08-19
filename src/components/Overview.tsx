"use client";
import React from "react";
import Inflow from "./Inflow";
import Chart from "./Chart";
import { useState } from "react";
const inflowItems = [
  {
    label: "Total Inflow",
    amount: "120,000,000.00",
    text: "#4545FE",
    percent: 2.5,
    icon: "/upgreen.svg",
  },
  {
    label: "MRR",
    amount: "50,000,000.00",
    text: "#12B76A",
    percent: 2.5,
    icon: "/upgreen.svg",
  },
  {
    label: "Commission Revenue",
    amount: "200,000,000.00",
    text: "#14B8A6",
    percent: 0.5,
    icon: "/downteal.svg",
  },
  {
    label: "GMV",
    amount: "100,000,000.00",
    text: "#F04438",
    percent: 0.5,
    icon: "/downred.svg",
  },
];

const Overview = () => {
  const [timePeriod, setTimePeriod] = useState("1 Year");

  const timePeriods = ["1 Week", "1 Month", "1 Year"];

  return (
    <div className=" border-[#E4E4E4] rounded-xl border w-full">
      <div className=" px-5 py-3 border-b-[#E4E4E4] border-b">
        <div className=" flex items-center justify-between mb-4">
          <div className="">
            <p className=" mb-3 font-semibold text-xl">Sales Overview</p>
            <p className=" text-[#606060] text-sm">
              Showing overview Jan 2022 - Sep 2022
            </p>
          </div>
          <button className=" text-sm font-medium  border-[#E4E4E4] border rounded-3xl px-7 py-4 flex justify-center items-center">
            View Transactions
          </button>
        </div>
        <div className=" flex justify-end">
          <ul className="flex items-center gap-3 text-[#3D3D3D]">
            {timePeriods.map((time) => (
              <li
                key={time}
                onClick={() => setTimePeriod(time)}
                className={`${
                  timePeriod == time
                    ? "bg-[#F5F5F5] px-5 py-2 rounded-lg text-sm font-medium text-[#3D3D3D]"
                    : " "
                }`}
              >
                {time}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="py-4 pl-2 pr-5 gap-2.5 grid grid-cols-1 md:grid-cols-2 items-start">
        <Chart />
        <div className=" grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-4 flex-1 w-full">
          {inflowItems.map((items) => (
            <Inflow
              key={items.label}
              label={items.label}
              amount={items.amount}
              text={items.text}
              percent={items.percent}
              icon={items.icon}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Overview;
