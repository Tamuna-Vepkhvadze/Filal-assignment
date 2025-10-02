

const About = () => {
  
    const stats = [
    { icon: "📷", value: "10,000+", label: "ფოტოები", color: "from-purple-500 to-pink-500" },
    { icon: "👥", value: "5,000+", label: "მომხმარებლები", color: "from-cyan-500 to-blue-500" },
    { icon: "🏆", value: "50+", label: "ჯილდოები", color: "from-green-500 to-emerald-500" },
    { icon: "❤️", value: "100%", label: "ხარისხი", color: "from-red-500 to-pink-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-4">
            ჩვენს შესახებ 🎨
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ჩვენ ვართ ფოტოგრაფიის მოყვარული გუნდი, რომელიც ქმნის უნიკალურ ვიზუალურ შედევრებს
          </p>
        </div>

        {/* Stats Section */}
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

        {/* Story Section */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                ჩვენი ისტორია
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                დაარსდა 2020 წელს, ჩვენი გალერეა გახდა ერთ-ერთი წამყვანი პლატფორმა 
                ფოტოგრაფიის მოყვარულებისთვის. ჩვენ გვჯერა, რომ ყოველი ფოტო არის უნიკალური 
                ხედვის გამოხატულება.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                დღეს ჩვენ ვართ თანამეგობრობა, რომელიც აერთიანებს ათასობით ფოტოგრაფს 
                და ხელოვნების მოყვარულს მთელი მსოფლიოდან.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-3xl blur-2xl opacity-30"></div>
              <div className="relative bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl h-96 flex items-center justify-center text-6xl">
                📷
              </div>
            </div>
          </div>
        </div>

        {/* Mission Section */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-8 rounded-2xl text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-4">🎯 მისია</h3>
            <p className="text-white text-opacity-90">
              ვქმნით პლატფორმას, სადაც ფოტოგრაფები შეუძლიათ გააზიარონ თავიანთი 
              შემოქმედება და შთაგონება.
            </p>
          </div>
          <div className="bg-gradient-to-br from-cyan-500 to-blue-500 p-8 rounded-2xl text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-4">👁️ ხედვა</h3>
            <p className="text-white text-opacity-90">
              გავხდეთ მსოფლიოში აღიარებული პლატფორმა ვიზუალური ხელოვნების 
              პოპულარიზაციისთვის.
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-8 rounded-2xl text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-4">💎 ღირებულებები</h3>
            <p className="text-white text-opacity-90">
              ხარისხი, კრეატიულობა და საზოგადოება - ეს არის ჩვენი მთავარი 
              პრინციპები.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};


export default About