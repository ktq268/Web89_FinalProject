import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const FeedbackCard = ({ content, name, role }) => (
  <div className="border rounded-2xl p-6 shadow-sm">
    <FaQuoteLeft className="text-4xl text-gray-300 mb-4" />
    <p className="text-sm text-gray-700 mb-6">{content}</p>
    <h3 className="font-bold">{name}</h3>
    <p className="text-gray-400 text-sm">{role}</p>
  </div>
);

const StudentFeedback = () => {
  const feedbacks = new Array(4).fill({
    content:
      "I must explain to you how all this mistaken. Idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound",
    name: "Roe Smith",
    role: "Designer",
  });

  return (
    <section className="py-12 text-center">
      <h2 className="text-2xl font-bold mb-2">Student Feedbacks</h2>
      <p className="text-gray-500 mb-10">
        What Students Say About Academy LMS
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-0">
        {feedbacks.map((fb, idx) => (
          <FeedbackCard key={idx} {...fb} />
        ))}
      </div>
    </section>
  );
};

export default StudentFeedback;
