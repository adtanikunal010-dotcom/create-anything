export function EmergingGoalCard({ icon, number, label }) {
  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 w-[180px] hover:border-[#e0ff00]/50 transition-all hover:scale-105">
      <div className="text-[#e0ff00] mb-3 flex justify-center">{icon}</div>
      <div className="text-3xl font-black text-[#e0ff00] mb-1 text-center">
        {number}
      </div>
      <div className="text-gray-400 text-sm font-medium text-center">
        {label}
      </div>
    </div>
  );
}
