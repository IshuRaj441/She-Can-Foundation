import { Suspense } from "react";

interface StatCardProps {
  title: string;
  value: number | string;
  icon: string;
  color: "purple" | "coral";
}

export default function StatCard({ title, value, icon, color }: StatCardProps) {
  const colorClass = color === "purple" ? "from-purple-500 to-purple-600" : "from-coral-500 to-coral-600";

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <Suspense fallback={<div className="h-8 w-24 bg-gray-200 rounded animate-pulse" />}>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
          </Suspense>
        </div>
        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colorClass} flex items-center justify-center text-white text-2xl`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
