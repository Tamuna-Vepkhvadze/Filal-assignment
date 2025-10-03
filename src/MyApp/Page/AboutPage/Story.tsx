

const StorySection = () => {
  return (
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
  )
}

export default StorySection
