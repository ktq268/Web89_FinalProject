import { featuredCourses } from "../data/courses.js";

export default function FeaturedCourses() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-10">Featured Courses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {featuredCourses.map(course => (
            <div
              key={course.id}
              className="bg-white shadow rounded-xl overflow-hidden hover:shadow-lg transition duration-300"
            >
              <div className="h-40 bg-gray-200">
                {course.image ? (
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                    Image Placeholder
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">{course.title}</h3>
                <p className="text-sm text-gray-500 mb-2">By {course.author}</p>
                <p className="text-orange-500 font-bold">{course.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
