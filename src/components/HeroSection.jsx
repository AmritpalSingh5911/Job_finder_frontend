import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search } from 'lucide-react'
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

 return (
  <div className="relative text-center px-4 overflow-hidden">
    {/* Background Layer */}
    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#f5f3ff] via-[#fff] to-[#e0f2fe] animate-gradient bg-[length:300%_300%]" />

    {/* Decorative Blobs */}
    <div className="absolute top-10 left-10 w-72 h-72 bg-[#6A38C2]/20 rounded-full blur-3xl animate-pulse -z-10" />
    <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#F83002]/20 rounded-full blur-3xl animate-pulse delay-1000 -z-10" />

    <div className="flex flex-col gap-6 my-20">
      {/* Badge */}
      <span className="mx-auto px-6 py-2 rounded-full bg-gradient-to-r from-[#FFE5E0] to-[#FFF6F5] text-[#F83002] font-semibold shadow-md">
        🚀 No. 1 Job Hunt Website
      </span>

      {/* Heading */}
      <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight drop-shadow-sm">
        Search, Apply & <br />
        Get Your{" "}
        <span className="bg-gradient-to-r from-[#6A38C2] via-[#9d6de8] to-[#F83002] bg-[length:200%_200%] animate-gradient-text bg-clip-text text-transparent">
          Dream Jobs
        </span>
      </h1>

      {/* Subtext */}
      <p className="text-gray-600 max-w-2xl mx-auto text-lg">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
        aspernatur temporibus nihil tempora dolor!
      </p>

      {/* Search Box */}
      <div className="flex w-full max-w-xl shadow-lg border border-gray-200 pl-4 rounded-full items-center gap-3 mx-auto bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
        <input
          type="text"
          placeholder="Find your dream jobs"
          onChange={(e) => setQuery(e.target.value)}
          className="outline-none border-none w-full py-3 text-gray-700 placeholder-gray-400 bg-transparent"
        />
        <Button
          onClick={searchJobHandler}
          className="rounded-r-full bg-[#6A38C2] hover:bg-[#542a9d] transition-colors duration-300 px-6 py-3"
        >
          <Search className="h-5 w-5 text-white" />
        </Button>
      </div>
    </div>
  </div>
);




}

export default HeroSection