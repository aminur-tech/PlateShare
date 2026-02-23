import React from "react";
import { Handshake, Users, Heart, ArrowRight } from "lucide-react";

const BecomePartner = () => {
  return (
    <section className="relative py-24 bg-base-100 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6">
        <div className="bg-gradient-to-br from-base-200 to-base-100 border border-base-300 rounded-[3.5rem] p-8 md:p-16 lg:p-20 relative overflow-hidden shadow-2xl shadow-purple-500/5">
          
          {/* Content Layout */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 text-orange-600 text-[10px] font-black uppercase tracking-[0.3em]">
                <Heart size={14} fill="currentColor" /> Change Starts with You
              </div>
              
              <h2 className="text-4xl md:text-6xl font-black text-base-content tracking-tighter leading-[0.95]">
                Ready to <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 italic">
                  Join the Fight?
                </span>
              </h2>

              <p className="text-lg text-base-content/60 font-medium leading-relaxed max-w-md">
                Whether you're a local restaurant with surplus or a passionate individual, your contribution bridges the gap between waste and want.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="group flex items-center justify-center gap-3 px-8 py-4 bg-orange-600 hover:bg-orange-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl shadow-orange-500/20">
                  Become a Volunteer
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="group flex items-center justify-center gap-3 px-8 py-4 bg-base-100 border-2 border-base-300 hover:border-purple-500 text-base-content rounded-2xl font-black text-xs uppercase tracking-widest transition-all">
                  Partner With Us
                  <Handshake size={18} className="text-purple-600" />
                </button>
              </div>
            </div>

            {/* Visual Bento/Grid Feature */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-8 rounded-[2.5rem] bg-purple-600 text-white flex flex-col justify-between aspect-square transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                <Users size={32} />
                <div>
                  <h4 className="font-black text-2xl tracking-tighter">1.2k+</h4>
                  <p className="text-[10px] font-bold uppercase opacity-70 tracking-widest">Active Volunteers</p>
                </div>
              </div>
              <div className="p-8 rounded-[2.5rem] bg-base-300 flex flex-col justify-between aspect-square mt-8 hover:scale-105 transition-transform duration-500">
                <div className="w-12 h-12 rounded-2xl bg-orange-500/20 flex items-center justify-center text-orange-600">
                  <Heart size={24} />
                </div>
                <div>
                  <h4 className="font-black text-2xl tracking-tighter text-base-content">Impact</h4>
                  <p className="text-[10px] font-bold uppercase opacity-50 tracking-widest text-base-content">Every bite counts</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BecomePartner;