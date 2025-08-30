import React, { useEffect, useState } from 'react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from '@/utils/constant';
import { setSingleJob } from '@/redux/jobSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import Navbar from './shared/Navbar';

const JobDescription = () => {
    const {singleJob} = useSelector(store => store.job);
    const {user} = useSelector(store=>store.auth);
    const isIntiallyApplied = singleJob?.applications?.some(application => application.applicant === user?._id) || false;
    const [isApplied, setIsApplied] = useState(isIntiallyApplied);

    const params = useParams();
    const jobId = params.id;
    const dispatch = useDispatch();

    const applyJobHandler = async () => {
        try {
            const res = await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`, {withCredentials:true});
            
            if(res.data.success){
                setIsApplied(true); // Update the local state
                const updatedSingleJob = {...singleJob, applications:[...singleJob.applications,{applicant:user?._id}]}
                dispatch(setSingleJob(updatedSingleJob)); // helps us to real time UI update
                toast.success(res.data.message);

            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }
    }

    useEffect(()=>{
        const fetchSingleJob = async () => {
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`,{withCredentials:true});
                if(res.data.success){
                    dispatch(setSingleJob(res.data.job));
                    setIsApplied(res.data.job.applications.some(application=>application.applicant === user?._id)) // Ensure the state is in sync with fetched data
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchSingleJob(); 
    },[jobId,dispatch, user?._id]);

   return (
    <>
    <Navbar />
  <div className="min-h-screen bg-gradient-to-br from-[#fdfdfd] via-[#f9f9ff] to-[#eef2ff] py-12 px-4">
    <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-10 border border-gray-100">
      
      {/* Header Section */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-extrabold text-3xl text-gray-900 tracking-tight">
            {singleJob?.title}
          </h1>
          <div className="flex items-center gap-3 mt-4 flex-wrap">
            <Badge className="text-blue-700 font-bold px-3 py-1 bg-blue-50 rounded-lg">
              {singleJob?.postion} Positions
            </Badge>
            <Badge className="text-[#F83002] font-bold px-3 py-1 bg-red-50 rounded-lg">
              {singleJob?.jobType}
            </Badge>
            <Badge className="text-[#7209b7] font-bold px-3 py-1 bg-purple-50 rounded-lg">
              {singleJob?.salary} LPA
            </Badge>
          </div>
        </div>

        <Button
          onClick={isApplied ? null : applyJobHandler}
          disabled={isApplied}
          className={`rounded-lg px-6 py-2 font-semibold text-white shadow-md transition-all duration-300 ${
            isApplied
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-[#7209b7] to-[#560bad] hover:opacity-90"
          }`}
        >
          {isApplied ? "Already Applied" : "Apply Now"}
        </Button>
      </div>

      {/* Divider */}
      <h1 className="border-b border-gray-200 font-semibold text-gray-800 py-4 mt-8 text-lg">
        Job Description
      </h1>

      {/* Job Details */}
      <div className="mt-6 space-y-4 text-gray-700 leading-relaxed">
        <h1 className="font-bold">
          Role: <span className="pl-2 font-normal text-gray-600">{singleJob?.title}</span>
        </h1>
        <h1 className="font-bold">
          Location: <span className="pl-2 font-normal text-gray-600">{singleJob?.location}</span>
        </h1>
        <h1 className="font-bold">
          Description: <span className="pl-2 font-normal text-gray-600">{singleJob?.description}</span>
        </h1>
        <h1 className="font-bold">
          Experience: <span className="pl-2 font-normal text-gray-600">{singleJob?.experience} yrs</span>
        </h1>
        <h1 className="font-bold">
          Salary: <span className="pl-2 font-normal text-gray-600">{singleJob?.salary} LPA</span>
        </h1>
        <h1 className="font-bold">
          Total Applicants: <span className="pl-2 font-normal text-gray-600">{singleJob?.applications?.length}</span>
        </h1>
        <h1 className="font-bold">
          Posted Date: <span className="pl-2 font-normal text-gray-600">{singleJob?.createdAt.split("T")[0]}</span>
        </h1>
      </div>
    </div>
  </div>
  </>
);

}

export default JobDescription