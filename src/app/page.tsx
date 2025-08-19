import Navbar from "@/components/Navbar";
import Features from "@/components/Features";
import Overview from "@/components/Overview";
import Card from "@/components/Card";
import Budget from "@/components/Budget";
import Calendar from "@/components/Calendar";



import { cardHeaders, featuresHeaders } from "@/lib/constants";

export default function Home() {
  return (
    <div className=" bg-white relative h-screen">
      <Navbar />
      <Calendar />
      <main className="w-[90%] mx-auto mt-3">
        <h2 className=" font-semibold text-xl mb-4">Welcome,Ahmed</h2>
        <div className=" grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className=" md:col-span-2">
            <Overview />
          </div>
          <div className=" md:col-span-1 grid grid-cols-1 gap-5 w-full">
            {cardHeaders.map((header) => (
              <Card
                key={header.label}
                label={header.label}
                activeAmount={header.active.number}
                archivedAmount={header.archived.number}
                total={header.total}
                active={header.active.label}
                archived={header.archived.label}
              />
            ))}
          </div>
        </div>
        <div className="flex md:flex-row flex-col items-center gap-4 mt-5 w-full">
          {featuresHeaders.map((features) => (
            <Features
              key={features.label}
              label={features.label}
              desc={features.description}
              img={features.image}
            />
          ))}
        </div>

        <Budget />
      </main>
      {/* <Example /> */}
    </div>
  );
}
