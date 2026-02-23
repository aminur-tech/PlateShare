import React from "react";
import { ShieldCheck, Truck, Users2, Activity, CheckCircle2 } from "lucide-react";

const features = [
  {
    id: 1,
    title: "Verified Donors",
    description: "Multi-step verification process for every food donor to maintain the highest safety standards.",
    icon: <ShieldCheck size={28} />,
    color: "from-blue-500 to-indigo-600",
  },
  {
    id: 2,
    title: "Safe Distribution",
    description: "Strict hygiene protocols and temperature-controlled handling for all perishable items.",
    icon: <CheckCircle2 size={28} />,
    color: "from-green-500 to-emerald-600",
  },
  {
    id: 3,
    title: "Live Tracking",
    description: "Real-time logistics monitoring from the moment food is listed to the final pickup point.",
    icon: <Activity size={28} />,
    color: "from-orange-500 to-pink-600",
  },
  {
    id: 4,
    title: "Community First",
    description: "A decentralized network built on trust, empowering local neighborhoods to be self-sufficient.",
    icon: <Users2 size={28} />,
    color: "from-purple-500 to-indigo-600",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-base-100 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-base-200 border border-base-300 text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-base-content/60">
            Reliability at Scale
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-base-content tracking-tighter leading-none">
            Why Trust <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600 italic">PlateShare?</span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="group relative p-8 rounded-[2.5rem] bg-base-200/50 border border-base-300 hover:border-purple-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/5 overflow-hidden"
            >
              {/* Animated Icon Container */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-8 shadow-lg shadow-indigo-500/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                {feature.icon}
              </div>

              <h3 className="text-xl font-black text-base-content mb-4 tracking-tight">
                {feature.title}
              </h3>
              
              <p className="text-sm text-base-content/60 font-medium leading-relaxed mb-6">
                {feature.description}
              </p>

              {/* Decorative Bottom Line */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-orange-500 to-purple-600 transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>

        {/* Trust Footer */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 opacity-40 grayscale group-hover:grayscale-0 transition-all">
           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-base-content/50 w-full text-center mb-2">Our Standards align with</p>
           <div className="flex gap-12 items-center">
             <span className="font-bold text-xl tracking-tighter">WHO Safety</span>
             <span className="font-bold text-xl tracking-tighter">Global Food Lab</span>
             <span className="font-bold text-xl tracking-tighter">ISO 22000</span>
           </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;