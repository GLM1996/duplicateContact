import React from "react";
import { FaCircleCheck } from "react-icons/fa6";

const CardStatusPeople = () => {

  return (
    <div className={`w-full rounded-xl border p-4 border-green-300 bg-green-50`}>
      
      {/* Banner */}
      <div className={`flex items-center justify-between px-4 py-2 rounded-lg mb-4 shadow border bg-green-600 text-white border-green-300`}>
        <FaCircleCheck className="mr-1 text-white text-xl animate-pulse" />
        <p className="font-semibold text-sm md:text-base text-center flex-1">
         OK — No está duplicado
        </p>
        <FaCircleCheck className="ml-1 text-white text-xl animate-pulse" />
      </div>     
    </div>
  );
};

export default CardStatusPeople;
