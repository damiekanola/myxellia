import Image from "next/image";

interface FeaturesProps {
  label: string;

  desc: string;
  img: string;
}

const Features: React.FC<FeaturesProps> = ({ label, desc, img }) => {
  return (
    <div className=" relative rounded-xl overflow-hidden w-[400px] h-[280px]">
      <Image src={img} alt="hot" fill className=" object-cover" />

      <div className=" absolute inset-0 bg-gradient-to-b from-black/5  to-black/60" />
      <div className=" space-y-1 absolute inset-0 p-4 flex flex-col justify-end text-white">
        <p className=" font-medium text-sm">{label}</p>
        <p className=" font-semibold text-lg">{desc}</p>
      </div>
    </div>
  );
};

export default Features;
