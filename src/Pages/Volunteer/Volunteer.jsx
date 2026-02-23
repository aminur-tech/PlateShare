import React from "react";
import { Heart, Globe, Clock, CheckCircle2, ArrowRight, Sparkles, ShieldCheck, Bike } from "lucide-react";

const Volunteer = () => {
  return (
    <main className="bg-base-100 overflow-hidden">
      {/* 1. Impact Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Animated Background Blob */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-orange-500/10 via-purple-500/5 to-transparent -z-10 blur-3xl opacity-50" />
        
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-base-200 border border-base-300 text-[10px] font-black uppercase tracking-[0.3em] mb-8 text-orange-600 animate-pulse">
            <Sparkles size={14} fill="currentColor" /> Hero Program
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-base-content tracking-tighter leading-[0.9] mb-8">
            Be the <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent italic">Change.</span>
          </h1>
          <p className="max-w-xl mx-auto text-lg text-base-content/60 font-medium leading-relaxed mb-10">
            Join a global network of 1,200+ volunteers bridging the gap between surplus food and empty plates.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-10 py-5 bg-orange-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-orange-500 transition-all shadow-xl shadow-orange-500/20 active:scale-95">
              Start Your Journey
            </button>
            <button className="px-10 py-5 bg-base-200 text-base-content border border-base-300 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-base-300 transition-all active:scale-95">
              View Benefits
            </button>
          </div>
        </div>
      </section>

      {/* 2. Why Volunteer (Modern Bento Grid) */}
      <section className="py-24 bg-base-200/50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-10 bg-base-100 border border-base-300 rounded-[3rem] hover:border-orange-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-600 mb-8 group-hover:scale-110 transition-transform">
                <Heart size={28} />
              </div>
              <h4 className="text-2xl font-black tracking-tight text-base-content mb-4 uppercase text-xs opacity-40">01. Purpose</h4>
              <h3 className="text-xl font-black text-base-content mb-4 tracking-tight">Make Impact</h3>
              <p className="text-sm text-base-content/50 font-medium leading-relaxed">
                Directly reduce hunger by rescuing meals that would otherwise go to landfill.
              </p>
            </div>

            <div className="group p-10 bg-base-100 border border-base-300 rounded-[3rem] hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/5 md:mt-12">
              <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-600 mb-8 group-hover:scale-110 transition-transform">
                <Globe size={28} />
              </div>
              <h4 className="text-2xl font-black tracking-tight text-base-content mb-4 uppercase text-xs opacity-40">02. Career</h4>
              <h3 className="text-xl font-black text-base-content mb-4 tracking-tight">Build Experience</h3>
              <p className="text-sm text-base-content/50 font-medium leading-relaxed">
                Gain leadership skills and build a portfolio of social impact work.
              </p>
            </div>

            <div className="group p-10 bg-base-100 border border-base-300 rounded-[3rem] hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/5">
              <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-600 mb-8 group-hover:scale-110 transition-transform">
                <Clock size={28} />
              </div>
              <h4 className="text-2xl font-black tracking-tight text-base-content mb-4 uppercase text-xs opacity-40">03. Ease</h4>
              <h3 className="text-xl font-black text-base-content mb-4 tracking-tight">Flexible Hours</h3>
              <p className="text-sm text-base-content/50 font-medium leading-relaxed">
                Choose tasks that fit your schedule—from 30 minutes to a full day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Responsibilities (Glassmorphism List) */}
      <section className="py-24 bg-base-100">
        <div className="container mx-auto px-6">
          <div className="bg-base-200 border border-base-300 rounded-[4rem] overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 md:p-20 bg-gradient-to-br from-purple-600 to-indigo-700 text-white">
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter leading-none mb-8">
                  What does a <br /> Volunteer do?
                </h2>
                <div className="aspect-video bg-white/10 backdrop-blur-2xl rounded-[2rem] border border-white/20 p-8 flex items-center justify-center">
                  <Bike size={120} className="text-white/20 animate-bounce" />
                </div>
              </div>

              <div className="p-12 md:p-20 space-y-10">
                {[
                  { title: "Collection", text: "Pick up surplus food from local restaurants.", icon: <Sparkles size={18}/> },
                  { title: "Safety First", text: "Maintain hygiene and temperature standards.", icon: <ShieldCheck size={18}/> },
                  { title: "Last Mile", text: "Deliver fresh meals directly to communities.", icon: <CheckCircle2 size={18}/> },
                  { title: "Logistics", text: "Update the donor and receiver in real-time.", icon: <ArrowRight size={18}/> },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-600 flex-shrink-0 group-hover:bg-orange-600 group-hover:text-white transition-all">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-black text-base-content text-lg tracking-tight mb-1">{item.title}</h4>
                      <p className="text-sm text-base-content/50 font-medium">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Final CTA */}
      <section className="py-32 text-center bg-base-100">
        <div className="container mx-auto px-6">
          <div className="relative inline-block">
            <h2 className="text-4xl md:text-7xl font-black text-base-content tracking-tighter mb-12">
              Ready to Save <br /> the Day?
            </h2>
            {/* Decorative arrow or icon could go here */}
          </div>
          <br />
          <button className="group relative px-12 py-6 bg-base-content text-base-100 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.3em] hover:scale-105 transition-all overflow-hidden">
            <span className="relative z-10">Open Application Form</span>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>
      </section>
    </main>
  );
};

export default Volunteer;