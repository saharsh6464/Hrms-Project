// src/components/CardStats.jsx
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

const CardStats = ({ title, value, growth, decline }) => {
  const isPositive = growth !== undefined;

  return (
    <div className="bg-gray-800 rounded-xl p-4 w-full shadow flex flex-col gap-2">
      <div className="text-sm text-gray-400">{title}</div>
      <div className="text-xl font-semibold">{value}</div>
      <div className={`text-sm flex items-center gap-1 ${isPositive ? "text-green-400" : "text-red-400"}`}>
        {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        {isPositive ? growth : decline}
      </div>
    </div>
  );
};

export default CardStats;
