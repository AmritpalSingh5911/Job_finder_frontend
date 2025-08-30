import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Button } from "./ui/button";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";

import Autoplay from "embla-carousel-autoplay";

const category = [
  "Frontend Developer",
  "Backend Developer",
  "Data Science",
  "Graphic Designer",
  "FullStack Developer",
];

const CategoryCarousel = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const searchJobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <div className="my-20 text-center">
      {/* Section Title */}
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-extrabold">
          Browse by <span className="text-[#6A38C2]">Categories</span>
        </h2>
        <div className="mt-3 h-1 w-20 mx-auto bg-gradient-to-r from-[#6A38C2] to-[#F83002] rounded-full"></div>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-base">
          Find jobs that fit your passion — explore different categories and
          land your dream role.
        </p>
      </div>

      {/* Category Carousel */}

      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 2000,
            stopOnInteraction: false,
          }),
        ]}
        className="w-full max-w-5xl mx-auto"
      >
        <CarouselContent>
          {category.map((cat, index) => (
            <CarouselItem
              key={index}
              className="md:basis-1/2 lg:basis-1/3 flex justify-center"
            >
              <Button
                onClick={() => searchJobHandler(cat)}
                variant="outline"
                className="rounded-full px-6 py-2 text-sm font-semibold 
                         border border-gray-200 shadow-sm bg-white/70 backdrop-blur-sm
                         hover:shadow-lg hover:scale-105 transition-all duration-300
                         hover:bg-gradient-to-r hover:from-[#6A38C2] hover:to-[#F83002] hover:text-white"
              >
                {cat}
              </Button>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Controls */}
        <CarouselPrevious className="left-[-3rem] bg-white/70 backdrop-blur-md border border-gray-200 shadow-md hover:bg-[#6A38C2] hover:text-white transition rounded-full p-2" />
        <CarouselNext className="right-[-3rem] bg-white/70 backdrop-blur-md border border-gray-200 shadow-md hover:bg-[#6A38C2] hover:text-white transition rounded-full p-2" />
      </Carousel>
    </div>
  );
};

export default CategoryCarousel;
