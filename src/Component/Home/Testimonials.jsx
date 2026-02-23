import React from "react";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Ahmed",
    role: "Volunteer",
    message: "PlateShare helped me make a real difference in my community. The platform is so intuitive and rewarding to use.",
    avatar: "S",
    color: "bg-purple-500/10 text-purple-600",
  },
  {
    id: 2,
    name: "Rahim Uddin",
    role: "Food Donor",
    message: "Now I can easily donate surplus food instead of wasting it. It’s a game-changer for local businesses like mine.",
    avatar: "R",
    color: "bg-orange-500/10 text-orange-600",
  },
  {
    id: 3,
    name: "Fatema Khatun",
    role: "Recipient",
    message: "This platform supported my family during difficult times. I am deeply grateful for the kindness of our neighbors.",
    avatar: "F",
    color: "bg-pink-500/10 text-pink-600",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-base-100 overflow-hidden">
      <div className="md:w-11/12 mx-auto">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="fill-orange-500 text-orange-500" />
            ))}
            <span className="text-xs font-black uppercase tracking-widest text-base-content/40 ml-2">
              Trusted by 5,000+ Users
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-base-content tracking-tighter leading-none">
            Voices of Our <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 italic">Community</span>
          </h2>
        </div>

        {/* Asymmetrical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {testimonials.map((item, index) => (
            <div
              key={item.id}
              className={`group relative p-10 rounded-[2.5rem] bg-base-200 border border-base-300 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/5 ${
                index === 1 ? "lg:mt-12" : "" // Staggered effect
              }`}
            >
              {/* Decorative Quote Icon */}
              <Quote 
                className="absolute top-8 right-8 text-base-content/5 group-hover:text-purple-500/10 transition-colors" 
                size={60} 
              />

              <p className="text-lg font-medium text-base-content/80 leading-relaxed mb-10 relative z-10">
                "{item.message}"
              </p>

              <div className="flex items-center gap-4 border-t border-base-300 pt-8">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl ${item.color}`}>
                  {item.avatar}
                </div>
                <div>
                  <h4 className="font-black text-base-content tracking-tight uppercase text-sm">
                    {item.name}
                  </h4>
                  <span className="text-xs font-bold text-base-content/40 uppercase tracking-widest">
                    {item.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;