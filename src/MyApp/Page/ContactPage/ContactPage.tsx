import { useState, type FormEvent } from "react";



const ContactPage = () => {
 const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e:FormEvent) => {
    e.preventDefault();
    alert('გმადლობთ! თქვენი შეტყობინება გაიგზავნა! 📩');
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    { icon: "✉️", title: "Email", value: "info@photogallery.ge", color: "from-purple-500 to-pink-500" },
    { icon: "☎️", title: "Phone", value: "+995 555 123 456", color: "from-cyan-500 to-blue-500" },
    { icon: "📍", title: "Address", value: "თბილისი, საქართველო", color: "from-green-500 to-emerald-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-4">
            დაგვიკავშირდით 💬
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            გვაქვს კითხვები? ჩვენ აქ ვართ დასახმარებლად!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">მოგვწერეთ შეტყობინება</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">სახელი</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition duration-300"
                  placeholder="თქვენი სახელი"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">ელ-ფოსტა</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition duration-300"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">შეტყობინება</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition duration-300 resize-none"
                  placeholder="თქვენი შეტყობინება..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition duration-300"
              >
                გაგზავნა ✉️
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-8 text-white shadow-2xl">
              <h2 className="text-3xl font-bold mb-4">მოგვწერეთ ნებისმიერ დროს!</h2>
              <p className="text-white text-opacity-90 text-lg">
                ჩვენ ვართ აქ 24/7, რომ უპასუხოთ თქვენს შეკითხვებს და დაგეხმაროთ 
                ფოტოგრაფიის სამყაროში.
              </p>
            </div>

            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-14 h-14 bg-gradient-to-r ${info.color} rounded-xl flex items-center justify-center text-2xl`}>
                    {info.icon}
                  </div>
                  <div>
                    <h3 className="text-gray-600 font-semibold">{info.title}</h3>
                    <p className="text-gray-800 text-lg font-bold">{info.value}</p>
                  </div>
                </div>
              </div>
            ))}

            <div className="bg-gradient-to-br from-cyan-500 to-blue-500 rounded-3xl p-8 text-white shadow-2xl">
              <h3 className="text-2xl font-bold mb-4">📱 სოციალური ქსელები</h3>
              <div className="flex space-x-4">
                {['Facebook', 'Instagram', 'Twitter'].map((social) => (
                  <button
                    key={social}
                    className="bg-white bg-opacity-20 backdrop-blur-sm px-6 py-2 rounded-full hover:bg-opacity-30 transition duration-300"
                  >
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default ContactPage