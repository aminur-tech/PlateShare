import React, { useEffect, useState } from 'react';
import SkeletonCard from '../Loading/SkeletonCard';
import FoodCard from '../Foods/FoodCard';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeaturedFoods = () => {
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [visibleCount, setVisibleCount] = useState(4);
    useEffect(() => {
        fetch('https://plate-share-server-cyan.vercel.app/foods')
            .then(res => res.json())
            .then(data => {
                setFoods(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <>
            {/* Featured Foods Section */}
            <section className="md:w-11/12 mx-auto px-6 py-24">
                <div className="text-center mb-16 space-y-4">
                    {/* Subtle Badge */}
                    <span className="text-purple-600 font-bold text-sm tracking-[0.2em] uppercase">Community Kitchen</span>

                    <h2 className="text-4xl md:text-6xl font-black text-base-content tracking-tight">
                        Featured Food <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">Donations</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-base-content/60 text-lg font-medium">
                        Discover freshly prepared meals and surplus food generously donated by our community members.
                    </p>
                </div>

                {/* Responsive Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {loading
                        ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
                        : foods.slice(0, visibleCount).map(food => <FoodCard key={food._id} food={food} />)
                    }
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-16">
                    {visibleCount < foods.length && (
                        <button
                            onClick={() => setVisibleCount(prev => prev + 4)}
                            className="px-10 py-4 bg-transparent border-2 border-purple-600/20 text-purple-600 font-black rounded-2xl hover:bg-purple-50 dark:hover:bg-purple-900/10 transition-all duration-300"
                        >
                            Load More
                        </button>
                    )}

                    <Link
                        to="/available-foods"
                        className="px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-black rounded-2xl shadow-xl shadow-purple-500/20 hover:scale-105 hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
                    >
                        See All Foods <ArrowUpRight size={20} />
                    </Link>
                </div>
            </section>

        </>
    );
};

export default FeaturedFoods;