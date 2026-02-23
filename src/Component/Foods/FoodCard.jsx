import React from "react";
import { CalendarDays, Package, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const FoodCard = ({ food }) => {
  const {
    food_image,
    food_name,
    additional_notes,
    food_quantity,
    expire_date,
    food_status,
    _id,
  } = food;

  // Shorter truncation for the compact look
  const shortNote = additional_notes
    ? additional_notes.split(" ").slice(0, 8).join(" ") + "..."
    : "No notes provided.";

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-[1.5rem] bg-base-100 border border-base-200 shadow-sm hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300">
      
      {/* Reduced Image Height (h-40) */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={food_image}
          alt={food_name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Status Badge - Smaller & Pinned to corner */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-lg px-2 py-1 text-[10px] font-bold backdrop-blur-md bg-black/40 text-white border border-white/20">
          <span className={`h-1.5 w-1.5 rounded-full ${
              food_status === "available" ? "bg-green-400" : "bg-rose-400"
          }`} />
          <span className="capitalize">{food_status}</span>
        </div>
      </div>

      {/* Tighter Padding (p-4) */}
      <div className="flex flex-col p-4 space-y-3">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-base-content group-hover:text-purple-600 transition-colors line-clamp-1">
            {food_name}
          </h3>
          <p className="text-[11px] italic text-base-content/50 line-clamp-1 mt-0.5">
            {shortNote}
          </p>
        </div>

        {/* Simplified Meta Info */}
        <div className="flex items-center justify-between text-[11px] font-semibold text-base-content/70 bg-base-200/50 p-2 rounded-xl border border-base-200/50">
          <div className="flex items-center gap-1.5">
            <Package size={12} className="text-pink-500" />
            <span>Qty: <span className="text-base-content">{food_quantity}</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <CalendarDays size={12} className="text-purple-500" />
            <span>{expire_date}</span>
          </div>
        </div>

        {/* Sleeker Button */}
        <Link
          to={`/foods/${_id}`}
          className="inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-black text-white bg-gradient-to-r from-purple-600 to-pink-500 shadow-md shadow-purple-500/20 hover:shadow-purple-500/30 transition-all active:scale-95"
        >
          View Details
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default FoodCard;