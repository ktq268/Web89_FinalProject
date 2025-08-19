export default function Banner() {
  return (
    <section
      className="bg-cover bg-center w-screen h-[600px] flex items-center relative"
      style={{
        backgroundImage: "url('src/assets/banner.jpg')",
        marginLeft: "calc(-50vw + 50%)",
        marginRight: "calc(-50vw + 50%)"
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between w-full">
        <div className="text-left max-w-xl">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-snug">
            Education WordPress Starter Theme <br /> For LearnPress - FREE
          </h1>
          <p className="text-gray-700 mt-4 text-base">
            Create a basic WordPress website using LearnPress and sell your courses online easily.
          </p>
          <div className="mt-6 flex gap-4 flex-wrap">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold shadow">
              Download Now For Free
            </button>
            <button className="border border-gray-700 text-gray-800 px-6 py-3 rounded-full font-semibold hover:bg-gray-100">
              Figma UI Kit - Free Download
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}