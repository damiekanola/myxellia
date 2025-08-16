import Navbar from "@/components/Navbar";
import Features from "@/components/Features";
import Overview from "@/components/Overview";
import Card from "@/components/Card";

export default function Home() {
  return (
    <div className=" bg-white">
      <Navbar />
      <main className="px-[78px] mt-3">
        <h2 className=" font-semibold text-xl mb-4">Welcome,Ahmed</h2>
        <div className=" grid grid-cols-3 gap-5">
          <div className=" col-span-2">
            <Overview />
          </div>
          <div className=" col-span-1 grid grid-cols-1 gap-5">
            <Card />
            <Card />
          </div>
        </div>
        <div className=" flex items-center justify-between gap-4 mt-5">

          <Features />
          <Features /><Features />
        </div>
      </main>
    </div>
  );
}
