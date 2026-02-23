import React from 'react';
import SkeletonCard from './SkeletonCard';

const AvailableSkeleton = () => {
  return (
    <div className="animate-pulse">
      {/* Header Skeleton */}
      <div className="bg-base-100 border-b border-base-300 pt-20 pb-12 mb-10">
        <div className="container mx-auto px-6">
          <div className="space-y-4">
            <div className="h-6 bg-base-300 rounded-full w-32" />
            <div className="h-12 bg-base-300 rounded-2xl w-64 md:w-96" />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Sidebar Skeleton */}
          <aside className="w-full lg:w-80 space-y-8">
            <div className="bg-base-100 rounded-[2.5rem] p-8 border border-base-300 space-y-10">
              <div className="space-y-3">
                <div className="h-3 bg-base-300 rounded w-20" />
                <div className="h-12 bg-base-200 rounded-2xl w-full" />
              </div>
              <div className="space-y-3">
                <div className="h-3 bg-base-300 rounded w-20" />
                <div className="h-12 bg-base-200 rounded-2xl w-full" />
              </div>
              <div className="pt-6 border-t border-base-300 space-y-4">
                <div className="h-4 bg-base-300 rounded w-1/2" />
                <div className="h-3 bg-base-200 rounded w-full" />
                <div className="h-3 bg-base-200 rounded w-full" />
              </div>
            </div>
            {/* Stats Badge Skeleton */}
            <div className="h-32 bg-base-300 rounded-[2.5rem] w-full" />
          </aside>

          {/* Grid Skeleton */}
          <main className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </main>
          
        </div>
      </div>
    </div>
  );
};

export default AvailableSkeleton;