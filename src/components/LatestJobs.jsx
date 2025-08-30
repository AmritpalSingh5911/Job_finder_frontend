import React from 'react'
import LatestJobCards from './LatestJobCards';
import { useSelector } from 'react-redux'; 

// const randomJobs = [1, 2, 3, 4, 5, 6, 7, 8];

const LatestJobs = () => {
    const {allJobs} = useSelector(store=>store.job);
   
  return (
  <div className="max-w-7xl mx-auto px-6 my-20">
    {/* Section Title */}
    <div className="text-center mb-12">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
        <span className="text-[#6A38C2]">Latest & Top</span> Job Openings
      </h1>
      <div className="mt-3 h-1 w-24 mx-auto bg-gradient-to-r from-[#6A38C2] to-[#F83002] rounded-full"></div>
      <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
        🚀 Explore the newest and most popular job opportunities handpicked for you.
      </p>
    </div>

    {/* Job Grid */}
    <div
      className={`grid justify-center gap-8 my-10 ${
        allJobs.length <= 2
          ? "grid-cols-1 md:grid-cols-2"
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      }`}
    >
      {allJobs.length <= 0 ? (
        <span className="text-gray-500 text-center col-span-full text-lg">
          🚫 No Job Available
        </span>
      ) : (
        allJobs?.slice(0, 6).map((job) => (
          <div
            key={job._id}
            className="max-w-sm mx-auto w-full transform transition-all duration-300 hover:scale-105 hover:shadow-xl rounded-2xl"
          >
            <LatestJobCards job={job} />
          </div>
        ))
      )}
    </div>

    {/* View All Button */}
    {allJobs.length > 6 && (
      <div className="text-center mt-12">
        <button className="px-8 py-3 rounded-full font-semibold shadow-lg bg-gradient-to-r from-[#6A38C2] to-[#F83002] text-white hover:shadow-xl hover:scale-110 transition-all duration-300">
          View All Jobs
        </button>
      </div>
    )}
  </div>
);


}

export default LatestJobs