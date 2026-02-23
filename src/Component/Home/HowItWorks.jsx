import React from "react";
import { Utensils, Search, HeartHandshake, Sparkles } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: <Utensils className="w-10 h-10" />,
      title: "Post Food",
      description: "Donators can easily post available food with details like quantity, pickup time, and location.",
      // Using your signature Orange to Purple flow
      iconColor: "text-orange-500",
      bgHover: "group-hover:bg-orange-50",
      num: "01"
    },
    {
      icon: <Search className="w-10 h-10" />,
      title: "Find Food",
      description: "Hungry members or organizations can browse live food listings nearby in real-time.",
      // Transitioning into the Purple brand color
      iconColor: "text-purple-600",
      bgHover: "group-hover:bg-purple-50",
      num: "02"
    },
    {
      icon: <HeartHandshake className="w-10 h-10" />,
      title: "Collect Food",
      description: "Pick up the food and share the joy! Help reduce waste and feed your local community.",
      // Finishing with the Pink/Magenta brand accent
      iconColor: "text-pink-500",
      bgHover: "group-hover:bg-pink-50",
      num: "03"
    }
  ];

  return (
    <section id="how-it-works" className="relative py-24 bg-base-200/50 overflow-hidden">
      <div className="md:w-11/12 mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles size={14} /> Step-by-Step
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-base-content tracking-tight mb-6">
            How It <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">Works</span>
          </h2>
          <p className="text-base-content/60 text-lg font-medium">
            Sharing food has never been easier! Follow these three simple steps to
            connect with the community and reduce food waste.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="group bg-base-100 p-10 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-base-content/5 relative overflow-hidden"
            >
              {/* Subtle Background Glow on Hover */}
              <div className={`absolute inset-0 opacity-0 transition-opacity duration-500 ${step.bgHover}`} />

              <div className="relative z-10">
                {/* Large Number Background */}
                <div className="absolute -top-4 -right-2 text-7xl font-black text-base-content/[0.03] group-hover:text-base-content/[0.07] transition-colors">
                  {step.num}
                </div>

                {/* Icon Container */}
                <div className={`${step.iconColor} mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3`}>
                  {step.icon}
                </div>

                <h3 className="text-2xl font-bold mb-4 text-base-content tracking-tight">
                  {index + 1}. {step.title}
                </h3>
                
                <p className="text-base-content/60 text-base leading-relaxed font-medium">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;