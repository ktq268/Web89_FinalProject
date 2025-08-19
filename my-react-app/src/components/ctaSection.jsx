import React from "react";
import { FaUserGraduate } from "react-icons/fa";

const CtaSection = () => {
  return (
   <section className="w-full bg-gradient-to-r from-blue-200 to-purple-200 my-12 rounded-xl h-[200px]">
  <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-8 pt-20">
    <div className="flex items-center gap-4 pl-10">
        <div className="bg-white p-4 rounded-full">
          <FaUserGraduate className="text-4xl text-gray-600" />
        </div>
        <h3 className="text-md md:text-lg font-semibold">
          Let’s Start With Academy LMS
        </h3>
      </div>
    <div className="flex gap-4">
      <button className="border border-orange-500 text-orange-500 px-4 py-2 rounded-full hover:bg-orange-100 transition">
        I’m A Student
      </button>
      <button className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition">
        Become An Instructor
      </button>
    </div>
  </div>
</section>

  );
};

export default CtaSection;
