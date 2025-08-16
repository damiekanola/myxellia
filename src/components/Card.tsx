import Image from "next/image"

const Card = () => {
  return (
      <div className=" border-[#E4E4E4] border rounded-2xl">
          <div className=" bg-[#F9FAFB] px-4 py-4 border-b-[#E4E4E4] flex items-center justify-between">
              <div className=" flex items-center gap-2.5">
                  <Image src={"/solarhome.svg"} alt="home" width={24} height={24} />
                  <p className=" text-sm">Listings Overview</p>
              </div>
              <div className=" flex">
                  <p className=" text-[#4545FE]">View All</p>
              </div>
              
          </div>

          <div className=" px-4 pb-4 pt-5 flex justify-between items-center">
              <div>
                  <p className=" mb-2 text-[#525252]">Total</p>
                  <p className=" font-semibold text-2xl">1.8k</p>
              </div>
              <div>
                  <p className=" mb-2 text-[#525252]">Active</p>
                  <p className=" font-semibold text-2xl">80</p>
              </div><div>
                  <p className=" mb-2 text-[#525252]">Archived</p>
                  <p className=" font-semibold text-2xl">1k</p>
              </div>
              
          </div>
      
    </div>
  )
}

export default Card
