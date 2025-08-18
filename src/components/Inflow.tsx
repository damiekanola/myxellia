import Image from "next/image";

interface InflowProps {
  label: string;
  amount: string;
  text: string;
  percent: number;
  icon: string;
}

const Inflow: React.FC<InflowProps> = ({
  label,
  amount,
  text,
  percent,
  icon,
}) => {
  return (
    <div className=" border border-[#E4E4E4] rounded-xl px-4 py-3 break-words">
      <p style={{ color: text }} className={`text-base font-semibold`}>
        ₦{amount}
      </p>
      <div className=" flex items-center mt-2 gap-1">
        <p className=" font-medium text-xs sm:text-sm">{label}</p>
        <div className=" flex items-center gap-1">
          <Image src={icon} alt="icon" width={14} height={14} />
          <p className=" text-[#12B76A] text-xs sm:text-sm">{percent}%</p>
        </div>
      </div>
    </div>
  );
};

export default Inflow;
