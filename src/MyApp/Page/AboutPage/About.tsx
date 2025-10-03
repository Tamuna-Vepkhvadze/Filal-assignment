import Mission from "./Mission";
import StatsSection from "./StatsSection";
import StorySection from "./Story";

const About = () => {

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
            <StatsSection/>
            <StorySection/>
            <Mission/>
 
      </div>
    </div>
  );
};


export default About