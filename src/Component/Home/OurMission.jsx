import React from "react";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  Utensils, 
  Users2, 
  Globe2, 
  Heart, 
  Leaf, 
  Zap,
  Quote
} from "lucide-react";

const OurMission = () => {
  return (
    <section id="our-mission" className="relative py-24 lg:py-32 bg-base-100 overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-purple-50/50 to-transparent pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-pink-100/40 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 md:w-11/12 mx-auto px-1">
        <div className="flex flex-col lg:flex-row items-start gap-20">
          
          {/* Left Side: Image & Floating Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:w-5/12 relative"
          >
            {/* Main Image with unique border radius */}
            <div className="relative rounded-tr-[10rem] rounded-bl-[10rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80" 
                alt="Community support"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-purple-900/10 mix-blend-multiply" />
            </div>

            {/* Floating Glass Testimonial Card */}
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-10 -right-6 lg:-right-12 p-8 bg-base-100 backdrop-blur-xl rounded-3xl shadow-xl border border-white max-w-xs"
            >
              <Quote className="text-purple-600 mb-4 fill-purple-600/10" size={32} />
              <p className="text-base-content font-medium italic mb-4">
                "PlateShare changed how our bakery handles surplus. Now, our bread feeds neighbors, not bins."
              </p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                <div>
                  <p className="text-sm font-bold">Local Bakery Owner</p>
                  <p className="text-xs text-base-content/50">Donor since 2024</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side: Narrative Content */}
          <div className="lg:w-7/12 space-y-10">
            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-purple-50 text-purple-700 text-xs font-black uppercase tracking-widest"
              >
                <Zap size={14} className="fill-purple-700" />
                Our Philosophy
              </motion.div>

              <h2 className="text-5xl md:text-7xl font-black text-base-content tracking-tighter leading-[0.9]">
                Bridging <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Abundance</span> <br />
                & Need.
              </h2>

              <p className="text-xl text-base-content/60 font-medium leading-relaxed max-w-2xl">
                We believe that food is a fundamental right. By merging technology with 
                human kindness, we’ve created a seamless pipeline to ensure 
                nutritious meals reach dinner tables instead of landfills.
              </p>
            </div>

            {/* Feature Grid with Minimal Styling */}
            <div className="grid grid-cols-2 gap-8">
              {[
                { icon: <Heart className="text-pink-500" />, title: "Kindness Driven", desc: "Built on mutual trust" },
                { icon: <Leaf className="text-emerald-500" />, title: "Zero Waste", desc: "Eco-conscious sharing" },
                { icon: <Users2 className="text-purple-500" />, title: "Local First", desc: "Strengthening neighborhoods" },
                { icon: <CheckCircle2 className="text-blue-500" />, title: "Safe & Secure", desc: "Verified community" },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ x: 5 }}
                  className="flex flex-col gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-base-100 border border-base-200 shadow-sm flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-black text-base-content">{item.title}</h4>
                    <p className="text-sm text-base-content/50 font-medium">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Modern Progress Stat */}
            <div className="pt-10 border-t border-base-200">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <p className="text-4xl font-black text-base-content">250,000+</p>
                  <p className="text-sm font-bold text-base-content/40 uppercase">Meals redirected to date</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-purple-600">84%</p>
                  <p className="text-xs font-bold text-base-content/40 uppercase">Efficiency Goal</p>
                </div>
              </div>
              <div className="h-3 w-full bg-base-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "84%" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-purple-600 to-pink-500 rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurMission;