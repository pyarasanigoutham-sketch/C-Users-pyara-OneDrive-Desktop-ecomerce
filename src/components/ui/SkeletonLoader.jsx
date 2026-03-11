import React from 'react';

const SkeletonLoader = ({ type = 'card', count = 1 }) => {
  const renderSkeleton = () => {
    switch (type) {
      case 'card':
        return (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 h-[380px] flex flex-col animate-pulse">
            <div className="bg-gray-200 h-48 w-full rounded-xl mb-4"></div>
            <div className="bg-gray-200 h-4 w-1/3 rounded mb-2"></div>
            <div className="bg-gray-200 h-5 w-full rounded mb-1"></div>
            <div className="bg-gray-200 h-5 w-2/3 rounded mb-4"></div>
            <div className="mt-auto flex justify-between items-end">
              <div className="bg-gray-200 h-6 w-1/4 rounded"></div>
              <div className="bg-gray-200 h-8 w-8 rounded-full"></div>
            </div>
          </div>
        );
      case 'detail':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-pulse">
            <div className="bg-gray-200 aspect-square rounded-2xl"></div>
            <div className="flex flex-col gap-4 py-6">
              <div className="bg-gray-200 h-6 w-1/4 rounded"></div>
              <div className="bg-gray-200 h-10 w-full rounded"></div>
              <div className="bg-gray-200 h-10 w-3/4 rounded"></div>
              <div className="bg-gray-200 h-8 w-1/3 rounded mt-4"></div>
              <div className="bg-gray-200 h-32 w-full rounded mt-6"></div>
              <div className="flex gap-4 mt-8">
                <div className="bg-gray-200 h-14 flex-1 rounded-xl"></div>
                <div className="bg-gray-200 h-14 flex-1 rounded-xl"></div>
              </div>
            </div>
          </div>
        );
      case 'cart-item':
        return (
          <div className="flex gap-4 p-4 border-b border-gray-100 animate-pulse">
            <div className="bg-gray-200 w-24 h-24 rounded-lg shrink-0"></div>
            <div className="flex-1 space-y-3 py-2">
              <div className="bg-gray-200 h-5 w-3/4 rounded"></div>
              <div className="bg-gray-200 h-4 w-1/4 rounded"></div>
              <div className="bg-gray-200 h-6 w-1/5 rounded"></div>
            </div>
          </div>
        );
      default:
        return <div className="bg-gray-200 h-10 w-full rounded animate-pulse"></div>;
    }
  };

  return (
    <>
      {[...Array(count)].map((_, index) => (
        <React.Fragment key={index}>
          {renderSkeleton()}
        </React.Fragment>
      ))}
    </>
  );
};

export default SkeletonLoader;
