import React from "react";
import { Target, Eye, ShieldCheck, Leaf, Users2, Sprout, ArrowRight, Activity, Zap } from "lucide-react";

const About = () => {
  return (
    <main className="bg-base-100 selection:bg-orange-500 selection:text-white">
      {/* 1. Hero: The "Smart" Entry */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        {/* Decorative Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />
        
        <div className="container mx-auto px-6">
          <div className="max-w-5xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-base-200 border border-base-300 text-[9px] font-black uppercase tracking-[0.4em] mb-8 text-orange-600">
              <Zap size={12} fill="currentColor" /> Intelligence in Giving
            </div>
            
            <h1 className="text-6xl md:text-[110px] font-black text-base-content tracking-[-0.06em] leading-[0.85] mb-12">
              The Protocol for <br />
              <span className="italic font-serif bg-gradient-to-r from-orange-500 via-rose-500 to-purple-600 bg-clip-text text-transparent">Zero Waste.</span>
            </h1>
            
            <div className="flex flex-col md:flex-row gap-12 items-end">
              <p className="text-xl text-base-content/60 font-medium leading-relaxed max-w-xl">
                PlateShare is a smart-logistics engine disguised as a community app. We treat food waste as a data problem that can be solved with human empathy.
              </p>
              <div className="hidden md:block w-px h-24 bg-base-300" />
              <div className="flex flex-col gap-1">
                <span className="text-4xl font-black tracking-tighter text-base-content">2026</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-base-content/40">Established</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Bento Impact: Data Meets Story */}
      <section className="py-24 bg-base-200/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Main Narrative Card */}
            <div className="md:col-span-8 p-12 bg-base-100 border border-base-300 rounded-[3.5rem] flex flex-col justify-between hover:border-orange-500/30 transition-all duration-500 group">
              <div>
                <h2 className="text-3xl font-black tracking-tighter text-base-content mb-6">Our Algorithm of Care</h2>
                <p className="text-lg text-base-content/50 font-medium leading-relaxed max-w-2xl">
                  Traditional food drives are slow. PlateShare is instant. We use real-time geolocation to bridge the gap between local vendors and immediate needs, ensuring food is never "trash," only "transit."
                </p>
              </div>
              <div className="mt-12 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-600 flex items-center justify-center text-white">
                  <Activity size={20} />
                </div>
                <span className="text-xs font-black uppercase tracking-widest">Real-time Node Network</span>
              </div>
            </div>

            {/* Side Small Card */}
            <div className="md:col-span-4 p-10 bg-gradient-to-br from-purple-600 to-indigo-700 rounded-[3.5rem] text-white flex flex-col justify-center text-center group">
               <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-500 italic font-serif">8k</div>
               <p className="text-xs font-bold uppercase tracking-widest opacity-70">Kilograms Rescued Monthly</p>
            </div>

            {/* Bottom Split */}
            <div className="md:col-span-5 p-10 bg-base-content text-base-100 rounded-[3.5rem] flex flex-col justify-between">
              <h3 className="text-2xl font-black tracking-tighter mb-4">The Vision</h3>
              <p className="text-sm opacity-60 font-medium leading-relaxed">
                To build a world where the infrastructure of food sharing is as seamless as the internet itself.
              </p>
            </div>

            <div className="md:col-span-7 p-10 bg-base-100 border border-base-300 rounded-[3.5rem] flex items-center gap-8">
               <div className="w-16 h-16 rounded-3xl bg-orange-500/10 flex items-center justify-center text-orange-600 flex-shrink-0">
                  <Target size={30} />
               </div>
               <div>
                  <h4 className="font-black text-lg">Target Zero</h4>
                  <p className="text-sm text-base-content/50 font-medium">Our mission is zero-waste, zero-hunger, and 100% community accountability.</p>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Core Values: Minimalist Grids */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <h2 className="text-5xl font-black tracking-tighter">Smart <span className="text-orange-600">Principles.</span></h2>
            <p className="text-base-content/40 font-bold uppercase text-[10px] tracking-[0.5em]">How we operate</p>
          </div>

          <div className="grid md:grid-cols-3 gap-16">
            {[
              { 
                title: "Decentralized", 
                desc: "No warehouses. We move food directly from donor to recipient via local volunteers.",
                icon: <Users2 size={24} />
              },
              { 
                title: "Verified", 
                desc: "Every node in our network—donor or volunteer—is vetted for safety and quality.",
                icon: <ShieldCheck size={24} />
              },
              { 
                title: "Impact-First", 
                desc: "Every rescue is tracked. We report back the exact impact of your contribution.",
                icon: <Leaf size={24} />
              },
            ].map((v, i) => (
              <div key={i} className="group cursor-default">
                <div className="mb-6 w-10 h-10 flex items-center justify-center border border-base-300 rounded-xl group-hover:bg-base-content group-hover:text-base-100 transition-all duration-300">
                  {v.icon}
                </div>
                <h3 className="text-xl font-black tracking-tight mb-4 uppercase text-sm tracking-[0.1em]">{v.title}</h3>
                <p className="text-base-content/50 font-medium leading-relaxed">{v.desc}</p>
                <div className="mt-6 h-px w-0 bg-orange-600 group-hover:w-full transition-all duration-700" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. The Final Call: High Impact */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="relative group bg-base-200 border border-base-300 rounded-[4rem] p-12 md:p-24 overflow-hidden text-center">
            {/* Background Text Watermark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-base-content/[0.02] select-none uppercase -z-10">
              PlateShare
            </div>
            
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-10">
              Ready to <span className="italic font-serif">synchronize</span> <br /> with your community?
            </h2>
            
            <button className="h-16 px-12 bg-base-content text-base-100 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-orange-600 hover:scale-105 transition-all active:scale-95 flex items-center gap-4 mx-auto">
              Start a Rescue <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;