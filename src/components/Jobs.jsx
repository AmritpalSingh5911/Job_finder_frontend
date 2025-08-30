import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import FilterCard from './FilterCard'
import Job from './Job';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';

// const jobsArray = [1, 2, 3, 4, 5, 6, 7, 8];

const Jobs = () => {
    const { allJobs, searchedQuery } = useSelector(store => store.job);
    const [filterJobs, setFilterJobs] = useState(allJobs);

    useEffect(() => {
        if (searchedQuery) {
            const filteredJobs = allJobs.filter((job) => {
                return job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
                    job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
                    job.location.toLowerCase().includes(searchedQuery.toLowerCase())
            })
            setFilterJobs(filteredJobs)
        } else {
            setFilterJobs(allJobs)
        }
    }, [allJobs, searchedQuery]);

    return (
  <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-white to-gray-100">
    <Navbar />

    <div className="flex">
      {/* Sidebar (Fixed Left) */}
      <aside className="w-[18%] min-h-[calc(100vh-64px)] bg-white border-r border-gray-200 shadow-lg p-6 sticky top-16 hidden md:block">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Filters</h2>
        <FilterCard />
      </aside>

      {/* Main Jobs Section */}
      <main className="flex-1 px-6 py-6">
        {filterJobs.length <= 0 ? (
          <div className="flex items-center justify-center h-[70vh] text-gray-500 font-medium text-lg">
            🚫 No jobs found. Try adjusting filters.
          </div>
        ) : (
          <div className="h-[88vh] overflow-y-auto custom-scrollbar pr-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filterJobs.map((job) => (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.3 }}
                  key={job?._id}
                  className="hover:scale-[1.02] transition-transform duration-200"
                >
                  <Job job={job} />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  </div>
);

}

export default Jobs