import Image from "next/image"


interface CardProps {
  label: string;
  total: string | number;          
  activeAmount: string | number;
  archivedAmount: string | number;
  active: string;                  
  archived: string;                
}

const Card: React.FC<CardProps>= ({label, total, activeAmount, archivedAmount,active, archived }) => {
  return (
      <div className=" border-[#E4E4E4] border rounded-2xl overflow-hidden w-full">
          <div className=" bg-[#F9FAFB] p-4 border-b-[#E4E4E4] flex items-center justify-between">
              <div className=" flex items-center gap-2.5">
                  <Image src={"/solarhome.svg"} alt="home" width={24} height={24} />
                  <p className=" text-sm">{label}</p>
              </div>
              <div className=" flex items-center gap-0.5">
                  <p className=" text-[#4545FE] text-sm">View All</p>
                  <Image src={"/caret.svg"} alt="icon" width={24} height={24} />
              </div>
              
          </div>

          <div className=" px-4 pb-4 pt-5 flex justify-between items-center">
              <div>
                  <p className=" mb-2 text-[#525252]">Total</p>
                  <p className=" font-semibold text-2xl">{total}</p>
              </div>
              <div>
                  <p className=" mb-2 text-[#525252]">{active}</p>
                  <p className=" font-semibold text-2xl">{activeAmount}</p>
              </div><div>
                  <p className=" mb-2 text-[#525252]">{archived}</p>
                  <p className=" font-semibold text-2xl">{archivedAmount}</p>
              </div>
              
          </div>
      
    </div>
  )
}

export default Card
