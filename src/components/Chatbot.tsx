import Image from "next/image"

const Chatbot = () => {
  return (
      <div className='fixed right-10 top-[70%] bg-[#242526] rounded-full p-4 border border-[#FFFFFF33] z-20'>
          <Image src={"/messages-3.svg"} alt="chatbot" width={24} height={24}  />
      
    </div>
  )
}

export default Chatbot
