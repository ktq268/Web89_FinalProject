import { categories } from "../data/categories.js";

export default function TopCategories() {
  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">Top Categories</h2>
          <p className="text-gray-500">Explore our Popular Categories</p>
        </div>
        <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-full hover:bg-gray-100">
          All Categories
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {categories.map((cat, index) => (
          <div key={index} className="border rounded-xl p-6 flex flex-col items-center text-center hover:shadow">
            <div className="text-orange-400 text-3xl mb-3">
               <cat.icon />
            </div>
            <h3 className="font-semibold text-black">{cat.label}</h3>
            <p className="text-gray-500 text-sm">{cat.count} Courses</p>
          </div>
        ))}
      </div>
    </section>
  );
}
