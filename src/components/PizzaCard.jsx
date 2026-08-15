import { Add, Remove } from "@mui/icons-material";
import { useState } from "react";
import pizza from "../assets/1617249653_40-p-pitstsa-na-belom-fone-krasivo-51 1.png"

export default function PizzaCard({name ,text, img}){
    const [count, setCount] = useState(1);
  const mainPrice = 8.35;
  const totalPrice = (mainPrice * count).toFixed(2);
  if(count < 1){
    setCount(1)
  }
    return (
    <div className="bg-[#140b07] text-white container m-auto md:w-80 px-8 p-5 rounded-4xl md:mt-30 mt-10">
      <img className="rounded-full md:w-60 w-30 m-auto md:mt-[-130px] mt-[-60px] cursor-pointer duration-300 ease-in-out hover:scale-110 active:scale-100" src={img} alt="" />
      <h1 className="font-bold md:text-3xl text-xl text-center mb-2">{name}</h1>
      <p className="text-center md:text-lg text-[8px]">{text}</p><br />
      <div className="md:flex hidden md:justify-evenly items-center gap-1">
        <p className="border md:px-3 px-2 py-1 md:py-2 rounded-full  duration-300 ease-in-out hover:scale-110 active:scale-100 cursor-pointer">22</p>
        <p className="md:py-2 md:px-3 px-2 py-1 rounded-full bg-amber-600  duration-300 ease-in-out hover:scale-110 active:scale-100 cursor-pointer">28</p>
        <p className="border md:px-3 px-2 py-1 md:py-2 rounded-full  duration-300 ease-in-out hover:scale-110 active:scale-100 cursor-pointer">33</p>
      </div><br className="md:block hidden"/>
      <div className="flex justify-center"><button className=" duration-300 ease-in-out cursor-pointer hover:scale-110 active:scale-100 border border-amber-600 text-amber-600 md:p-3 p-1 md:w-60 rounded-4xl">+Ingridients</button></div><br className="md:block hidden" />
      <div className="flex md:justify-between justify-center md:my-5 my-1">
        <h1 className="md:text-2xl md:text-start">{totalPrice}$</h1>
        <div className="md:flex hidden items-center justify-end gap-2 w-full">
          <div className="duration-300 ease-in-out hover:scale-110 cursor-pointer active:scale-100 p-1 border border-white text-white rounded-full" onClick={() => setCount((prev) => prev - 1)} ><Remove /></div>
          <p className="font-bold text-2xl">{count}</p>
          <div className="duration-300 ease-in-out hover:scale-110 active:scale-100 p-1 text-amber-600 bg-amber-600 text-white rounded-full cursor-pointer" onClick={() => setCount((prev) => prev + 1)}><Add /></div>
        </div>
      </div>
      <div className="flex justify-center"><button className="bg-amber-600 md:p-3 p-1 w-50 rounded-full duration-300 ease-in-out hover:scale-110 active:scale-100 cursor-pointer">Order Now</button></div>
    </div>
    )
}