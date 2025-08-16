import Image from "next/image";

const Features = () => {
  return (
    <div className=" relative rounded-xl overflow-hidden w-[400px] h-[280px]">
      <Image src={"/hot.jpg"} alt="hot" fill className=" object-cover" />

      <div className=" absolute inset-0 bg-gradient-to-b from-black/5  to-black/60" />
      <div className=" space-y-1 absolute inset-0 p-4 flex flex-col justify-end text-white">
        <p className=" font-medium text-sm">MOST CLICKED</p>
        <p className=" font-semibold text-lg">Urban Prime Plaza Premiere</p>
      </div>
    </div>
  );
};

export default Features;
