import React from "react";
import { FaTriangleExclamation  } from "react-icons/fa6"; // si no tienes react-icons te digo abajo

const CardDuplicated = ({ items = [] }) => {
  return (
    <div className="w-full rounded-xl border border-red-300 bg-red-50 p-4">
      
      {/* Banner rojo */}
      <div className="flex items-center justify-between bg-red-600 text-white px-4 py-2 rounded-lg mb-4 shadow">
        
        {/* Sirena izquierda */}
        <FaTriangleExclamation  className="mr-1 text-white text-xl animate-pulse" />

        {/* Texto */}
        <p className="font-semibold text-sm md:text-base text-center flex-1">
          DUPLICADO — Contacte al admin
        </p>

        {/* Sirena derecha */}
        <FaTriangleExclamation  className="ml-1 text-white text-xl animate-pulse" />
      </div>

      {/* Lista de circulitos */}
      <div className="flex flex-wrap gap-2">
        {items.map((people, index) => {
          const name = people?.name || "N/A";
          const firstLetter = name.trim().charAt(0).toUpperCase() || "?";

          return (
            <a
              key={people?.id || index}
              href={`https://homelasvegasnevada.followupboss.com/2/people/view/${people.id}`}
              target="_blank"
              rel="noreferrer"
              title={name} // ✅ tooltip
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-red-300 text-red-700 font-bold hover:bg-red-100 hover:scale-105 transition"
            >
              {firstLetter}
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default CardDuplicated;
