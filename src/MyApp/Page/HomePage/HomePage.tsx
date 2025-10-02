import { useState } from "react";


const HomePage = () => {
  const images = [
    { id: 1, title: "Mountain Sunrise", category: "Nature", color: "from-orange-400 to-pink-500" },
    { id: 2, title: "City Lights", category: "Urban", color: "from-blue-400 to-purple-500" },
    { id: 3, title: "Ocean Waves", category: "Nature", color: "from-cyan-400 to-blue-500" },
    { id: 4, title: "Forest Path", category: "Nature", color: "from-green-400 to-emerald-500" },
    { id: 5, title: "Desert Dunes", category: "Landscape", color: "from-yellow-400 to-orange-500" },
    { id: 6, title: "Northern Lights", category: "Nature", color: "from-green-400 to-purple-500" },
    { id: 7, title: "Street Art", category: "Urban", color: "from-pink-400 to-red-500" },
    { id: 8, title: "Sunset Beach", category: "Nature", color: "from-orange-400 to-purple-500" },
    { id: 9, title: "Mountain Peak", category: "Adventure", color: "from-slate-400 to-blue-500" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", "Nature", "Urban", "Landscape", "Adventure"];

  const filteredImages = selectedCategory === "All" 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-4">
            ჩვენი გალერეა 📸
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            აღმოაჩინეთ საუკეთესო ფოტოების კოლექცია
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition duration-300 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition duration-500 transform hover:-translate-y-2"
            >
              <div className={`h-80 bg-gradient-to-br ${image.color} flex items-center justify-center text-6xl`}>
                📷
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{image.title}</h3>
                  <span className="inline-block px-3 py-1 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-white text-sm">
                    {image.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage