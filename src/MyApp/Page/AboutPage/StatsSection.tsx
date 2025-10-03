

const StatsSection = () => {

    const stats = [
    { icon: "📷", value: "10,000+", label: "ფოტოები", color: "from-purple-500 to-pink-500" },
    { icon: "👥", value: "5,000+", label: "მომხმარებლები", color: "from-cyan-500 to-blue-500" },
    { icon: "🏆", value: "50+", label: "ჯილდოები", color: "from-green-500 to-emerald-500" },
    { icon: "❤️", value: "100%", label: "ხარისხი", color: "from-red-500 to-pink-500" },
  ];
  return (
 
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 text-center"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mb-4 mx-auto text-2xl`}>
                {stat.icon}
              </div>
              <h3 className="text-4xl font-bold text-gray-800 mb-2">{stat.value}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
  )
}

export default StatsSection