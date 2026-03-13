import { motion } from "motion/react";

export default function PropertySkeleton() {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 animate-pulse">
      <div className="aspect-[4/3] bg-slate-200"></div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="h-6 bg-slate-200 rounded-lg w-2/3"></div>
          <div className="w-10 h-10 bg-slate-200 rounded-full"></div>
        </div>
        <div className="h-4 bg-slate-200 rounded-lg w-1/2 mb-6"></div>
        <div className="flex gap-4 mb-6">
          <div className="h-4 bg-slate-200 rounded-lg w-16"></div>
          <div className="h-4 bg-slate-200 rounded-lg w-16"></div>
        </div>
        <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
          <div className="h-8 bg-slate-200 rounded-lg w-24"></div>
        </div>
      </div>
    </div>
  );
}

export function PropertyDetailsSkeleton() {
  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto animate-pulse">
      <div className="h-6 bg-slate-200 rounded-lg w-32 mb-8"></div>
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <div className="aspect-video bg-slate-200 rounded-[40px] mb-8"></div>
          <div className="flex gap-4 mb-10">
            <div className="w-32 h-24 bg-slate-200 rounded-2xl"></div>
            <div className="w-32 h-24 bg-slate-200 rounded-2xl"></div>
          </div>
          <div className="h-10 bg-slate-200 rounded-lg w-3/4 mb-4"></div>
          <div className="h-4 bg-slate-200 rounded-lg w-1/2 mb-10"></div>
          <div className="grid grid-cols-4 gap-6 mb-10">
            {[1, 2, 3, 4].map(i => <div key={i} className="h-20 bg-slate-200 rounded-3xl"></div>)}
          </div>
        </div>
        <div className="lg:col-span-1">
          <div className="h-[400px] bg-slate-200 rounded-[32px]"></div>
        </div>
      </div>
    </div>
  );
}
