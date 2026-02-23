import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Heart, Users, Utensils, Sparkles } from "lucide-react";

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [
    {
      id: 1,
      image: "https://i.ibb.co/Xx1KBpWp/s1.jpg",
      title: "Share Your Surplus, Feed a Soul",
      description: "PlateShare connects generous donors with local communities to ensure no good food goes to waste.",
      icon: <Heart className="text-purple-500" size={24} />,
    },
    {
      id: 2,
      image: "https://i.ibb.co/nsW6DTXh/s2.jpg",
      title: "Building Stronger Neighborhoods",
      description: "A simple meal shared is a step toward a stronger, more connected community for everyone.",
      icon: <Users className="text-pink-500" size={24} />,
    },
    {
      id: 3,
      image: "https://i.ibb.co/jkFWqsDw/s3.jpg",
      title: "Fresh Food for Everyone",
      description: "Access healthy, home-cooked, or surplus meals in your area with just a few clicks.",
      icon: <Utensils className="text-purple-400" size={24} />,
    },
  ];

  return (
    <section className="relative min-h-[70vh] flex items-center bg-base-100 overflow-hidden">
      
      {/* --- PROFESSIONAL BACKGROUND GRADIENTS --- */}
      {/* Primary Mesh Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[60%] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[50%] bg-pink-500/10 blur-[120px] rounded-full pointer-events-none"></div>
      
      {/* Subtle Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Cpath d='M36 34v2E5.2 0L30 30l-5.2 5.2V34l5.2-5.2L24.8 24v-1.2l5.2 5.2 5.2-5.2V24l-5.2 5.2L36 34z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}>
      </div>

      <div className="w-full md:w-11/12 mx-auto px-1 py-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* LEFT CONTENT */}
          <div className="w-full lg:w-3/5 space-y-8 text-center lg:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5 }}
              >
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-6">
                  <Sparkles size={16} className="text-purple-600" />
                  <span className="text-xs font-bold uppercase tracking-widest text-purple-700 dark:text-purple-300">
                    Community Driven Platform
                  </span>
                </div>

                {/* Heading */}
                <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] text-base-content mb-6">
                  {slides[activeIndex].title.split(' ').map((word, i) => (
                    <span key={i} className={i > 3 ? "bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent" : ""}>
                      {word}{" "}
                    </span>
                  ))}
                </h1>

                {/* Description */}
                <p className="text-lg lg:text-xl text-base-content/70 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                  {slides[activeIndex].description}
                </p>

                {/* CTAs */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-5 mt-10">
                  <Link
                    to="/available-foods"
                    className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl shadow-purple-500/20"
                  >
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    <span className="relative flex items-center gap-2">
                      Browse Meals <ArrowRight size={20} />
                    </span>
                  </Link>

                  <Link
                    to="/dashboard/add-food"
                    className="px-8 py-4 border-2 border-purple-600/30 text-purple-600 dark:text-purple-400 font-bold rounded-2xl hover:bg-purple-600/5 transition-all"
                  >
                    Become a Donor
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT IMAGE WITH GLASS FRAME */}
          <div className="w-full lg:w-2/6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative z-20"
            >
              {/* The "Device" Frame */}
              <div className="p-3 bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md rounded-[3rem] border border-white/30 shadow-2xl">
                <div className="rounded-[2.4rem] overflow-hidden aspect-[4/5] relative">
                  <Swiper
                    modules={[Autoplay, EffectFade, Pagination]}
                    effect="fade"
                    autoplay={{ delay: 4000 }}
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                    className="w-full h-full"
                  >
                    {slides.map((slide) => (
                      <SwiperSlide key={slide.id}>
                        <img src={slide.image} alt="Slide" className="w-full h-full object-cover" />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                  
                  {/* Floating Icon on Image */}
                  <div className="absolute top-6 right-6 p-4 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-lg z-30">
                    {slides[activeIndex].icon}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Decorative Purple/Pink Ring behind image */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;