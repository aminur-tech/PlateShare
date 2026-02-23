import React from "react";
import { Utensils, Users, HeartHandshake, MapPin } from "lucide-react";

const stats = [
  { 
    id: 1, 
    number: "5,400+", 
    label: "Meals Shared", 
    icon: <Utensils className="w-5 h-5" />,
    color: "from-orange-500 to-red-500" 
  },
  { 
    id: 2, 
    number: "1,250", 
    label: "Volunteers", 
    icon: <Users className="w-5 h-5" />,
    color: "from-purple-600 to-indigo-600" 
  },
  { 
    id: 3, 
    number: "320+", 
    label: "Partners", 
    icon: <HeartHandshake className="w-5 h-5" />,
    color: "from-pink-500 to-rose-600" 
  },
  { 
    id: 4, 
    number: "48", 
    label: "Cities", 
    icon: <MapPin className="w-5 h-5" />,
    color: "from-blue-500 to-cyan-600" 
  },
];

const ImpactStats = () => {
  return (
    <section className="relative py-24 bg-base-100 overflow-hidden">
      {/* Dynamic Background Blurs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="relative bg-base-200/50 border border-base-300 backdrop-blur-md rounded-[3rem] p-12 md:p-20 overflow-hidden shadow-2xl shadow-purple-500/5">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="text-left space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 text-[10px] font-black uppercase tracking-[0.2em]">
                Live Analytics
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-base-content tracking-tighter leading-none">
                Small Actions, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600">Massive Impact.</span>
              </h2>
            </div>
            <p className="text-base-content/60 font-medium text-lg leading-relaxed lg:border-l lg:border-base-300 lg:pl-12">
              Every donation contributes to a larger mission of sustainability. We track every gram of food saved to ensure transparency and community growth.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.id} className="group relative">
                <div className="flex flex-col items-start space-y-3 p-6 rounded-3xl hover:bg-base-100 transition-all duration-500">
                  {/* Icon Badge */}
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                    {stat.icon}
                  </div>
                  
                  <div>
                    <h3 className="text-3xl md:text-5xl font-black text-base-content tracking-tighter group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                      {stat.number}
                    </h3>
                    <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-base-content/40 mt-1">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Decorative Graph Line (Optional visual flourish) */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 opacity-20" />
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;