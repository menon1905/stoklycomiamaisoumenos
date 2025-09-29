import React from 'react';

const SkeletonCard = () => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
    <div className="flex items-center space-x-4">
      <div className="w-12 h-12 rounded-lg bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
      <div>
        <div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-2"></div>
        <div className="h-6 w-32 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></div>
      </div>
    </div>
    <div className="h-3 w-40 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mt-3"></div>
  </div>
);

const SkeletonChart = ({ className = '' }: { className?: string }) => (
  <div className={`bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 animate-pulse ${className}`}>
    <div className="h-5 w-48 bg-slate-200 dark:bg-slate-700 rounded mb-2"></div>
    <div className="h-4 w-64 bg-slate-200 dark:bg-slate-700 rounded mb-6"></div>
    <div className="h-80 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
  </div>
);

const AISkeleton = () => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 h-full animate-pulse">
        <div className="h-6 w-3/4 bg-slate-200 dark:bg-slate-700 rounded mb-6"></div>
        <div className="space-y-4">
            <div className="h-20 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
            <div className="h-20 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
            <div className="h-20 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
        </div>
    </div>
);

export const DashboardSkeleton: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="h-9 w-64 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <SkeletonChart />
        </div>
        <div className="lg:col-span-1">
          <AISkeleton />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkeletonChart />
        <SkeletonChart />
      </div>
    </div>
  );
};
