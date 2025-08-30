import React, { useEffect } from 'react'
import Navbar from './shared/Navbar'
import Job from './Job';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import useGetAllJobs from '@/hooks/useGetAllJobs';

// const randomJobs = [1, 2,45];

const Browse = () => {
    useGetAllJobs();
    const {allJobs} = useSelector(store=>store.job);
    const dispatch = useDispatch();
    useEffect(()=>{
        return ()=>{
            dispatch(setSearchedQuery(""));
        }
    },[])
    return (
  <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-white to-gray-100">
    <Navbar />

    <div className="max-w-7xl mx-auto my-10 pl-6">
      {/* Heading */}
      <h1 className="font-extrabold text-2xl text-gray-800 mb-8 flex items-center gap-2">
        🔍 Search Results 
        <span className="text-blue-600">({allJobs.length})</span>
      </h1>

      {/* Jobs Grid (left aligned with small gap) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 justify-start">
        {allJobs.map((job) => {
          return (
            <div className="transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg rounded-xl">
              <Job key={job._id} job={job} />
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

}

export default Browse