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
    <div className=" border border-[#E4E4E4] rounded-xl p-3 break-words w-full">
      <p style={{ color: text }} className={`text-lg font-semibold`}>
        ₦{amount}
      </p>
      <div className=" flex items-center mt-2 gap-1">
        <p className=" font-medium text-[10px] break-words">{label}</p>
        <div className=" flex items-center gap-1">
          <Image src={icon} alt="icon" width={14} height={14} />
          <p className=" text-[#12B76A] text-[10px] break-words">{percent}%</p>
        </div>
      </div>
    </div>
  );
};

export default Inflow;
