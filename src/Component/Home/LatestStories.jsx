import React from "react";
import { ArrowRight, Calendar, Clock, Sparkles } from "lucide-react";

const posts = [
  {
    id: 1,
    title: "How Food Waste Impacts Climate Change",
    description: "Learn how reducing food waste can help fight climate change through simple logistics.",
    category: "Environment",
    date: "Feb 20, 2026",
    img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=500&auto=format&fit=crop",
    color: "from-orange-500 to-red-500"
  },
  {
    id: 2,
    title: "PlateShare Helped 500 Families",
    description: "See how our community came together to support local families during the winter season.",
    category: "Community",
    date: "Feb 18, 2026",
    img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=500&auto=format&fit=crop",
    color: "from-purple-600 to-pink-500"
  },
  {
    id: 3,
    title: "5 Easy Ways to Donate Food",
    description: "Simple steps you can take to make a big difference in your neighborhood today.",
    category: "Tips",
    date: "Feb 15, 2026",
    img: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=500&auto=format&fit=crop",
    color: "from-blue-500 to-purple-600"
  },
];

const LatestStories = () => {
  return (
    <section className="py-24 bg-base-100 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header with Badge */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              <Sparkles size={12} /> The Journal
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-base-content tracking-tighter">
              Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600">Stories</span> & Updates
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-sm font-black uppercase tracking-widest text-base-content/40 hover:text-orange-500 transition-colors">
            View All Posts <ArrowRight size={16} />
          </button>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group relative flex flex-col bg-base-100 rounded-[2.5rem] border border-base-300 overflow-hidden hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={post.img} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className={`absolute top-6 left-6 px-4 py-1.5 rounded-xl bg-gradient-to-r ${post.color} text-white text-[10px] font-black uppercase tracking-widest`}>
                  {post.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-base-content/40 text-xs font-bold mb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} /> {post.date}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={14} /> 4 min read
                  </div>
                </div>

                <h3 className="text-2xl font-black text-base-content mb-4 tracking-tight leading-snug group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-pink-500 transition-all duration-300">
                  {post.title}
                </h3>
                
                <p className="text-base-content/60 text-sm font-medium leading-relaxed mb-8 flex-1">
                  {post.description}
                </p>

                <div className="pt-6 border-t border-base-300">
                  <button className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-base-content hover:text-orange-500 transition-all group/btn">
                    Read Full Story 
                    <ArrowRight size={18} className="group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        
        {/* Mobile View All Button */}
        <button className="w-full mt-12 md:hidden flex justify-center items-center gap-2 text-sm font-black uppercase tracking-widest text-base-content/40">
          View All Posts <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
};

export default LatestStories;