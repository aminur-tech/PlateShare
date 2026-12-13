import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, SortAsc, LayoutGrid, ArrowLeft, Info, Sparkles } from "lucide-react";
import FoodCard from "../../Component/Foods/FoodCard";
import AvailableSkeleton from "../../Component/Loading/AvailableSkeleton";

const AvailableFoods = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    fetch("https://plate-share-server-cyan.vercel.app/foods")
      .then((res) => res.json())
      .then((data) => {
        setFoods(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, sortOrder]);

  let availableFoods = foods.filter((food) => food.food_status === "available");

  if (searchTerm.trim()) {
    availableFoods = availableFoods.filter((food) =>
      food.food_name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  if (sortOrder === "asc") {
    availableFoods = [...availableFoods].sort((a, b) => a.food_quantity - b.food_quantity);
  } else if (sortOrder === "desc") {
    availableFoods = [...availableFoods].sort((a, b) => b.food_quantity - a.food_quantity);
  }

  const totalPages = Math.ceil(availableFoods.length / itemsPerPage);
  const currentFoods = availableFoods.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (loading) {
    return (
      <div className="min-h-screen md:w-11/12 mx-auto bg-base-200/30 pb-20 transition-colors duration-300">
        <AvailableSkeleton />
      </div>
    );
  }
  

  return (
    <div className="min-h-screen md:w-11/12 mx-auto bg-base-200/30 pb-20 transition-colors duration-300">
      {/* Dynamic Header Area */}
      <div className="bg-base-100 border-b border-base-300 pt-20 pb-12 mb-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles size={14} /> Feed the Community
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-base-content tracking-tighter leading-tight">
                Available <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">Donations</span>
              </h1>
            </div>
            <Link 
              to="/" 
              className="group flex items-center gap-2 text-sm font-bold text-base-content/60 hover:text-purple-600 transition-colors"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* LEFT PANEL: The Filter Sidebar */}
          <aside className="w-full lg:w-80 space-y-8 lg:sticky lg:top-28 h-fit">
            <div className="bg-base-100 rounded-[2.5rem] p-8 border border-base-300 shadow-sm space-y-8">
              
              {/* Search Box */}
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-base-content/40 flex items-center gap-2">
                  <Search size={12} /> Search Food
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="E.g. Fresh Bread..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-base-200 border-none rounded-2xl py-4 pl-5 pr-12 text-sm focus:ring-2 focus:ring-purple-500/30 transition-all text-base-content placeholder:text-base-content/30"
                  />
                  <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-base-content/20" />
                </div>
              </div>

              {/* Sort Box */}
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-base-content/40 flex items-center gap-2">
                  <SortAsc size={12} /> Sort By
                </label>
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="w-full bg-base-200 border-none rounded-2xl py-4 px-5 text-sm appearance-none focus:ring-2 focus:ring-purple-500/30 cursor-pointer text-base-content"
                >
                  <option value="default">Default Order</option>
                  <option value="asc">Quantity: Low to High</option>
                  <option value="desc">Quantity: High to Low</option>
                </select>
              </div>

              {/* Tips Section */}
              <div className="pt-6 border-t border-base-300">
                <div className="flex items-center gap-2 text-orange-500 mb-4">
                  <Info size={16} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Community Tips</span>
                </div>
                <ul className="space-y-4">
                  {["Verify pickup times", "Message donor early", "Bring containers"].map((tip, i) => (
                    <li key={i} className="text-xs text-base-content/60 font-semibold flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500/40" /> {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Total Count Badge */}
            <div className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-[2.5rem] p-8 text-white shadow-xl shadow-purple-500/10">
              <p className="text-[10px] font-black uppercase opacity-70 mb-1 tracking-[0.2em]">Live Status</p>
              <p className="text-4xl font-black">{availableFoods.length}</p>
              <p className="text-xs font-bold opacity-80 uppercase mt-1">Available Items</p>
            </div>
          </aside>

          {/* RIGHT PANEL: Grid Area */}
          <main className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              { currentFoods.length > 0 ? (
                currentFoods.map((food) => <FoodCard key={food._id} food={food} />)
              ) : (
                <div className="col-span-full py-24 text-center bg-base-100 rounded-[3.5rem] border-2 border-dashed border-base-300">
                  <LayoutGrid className="mx-auto text-base-content/10 mb-6" size={64} />
                  <h2 className="text-2xl font-black text-base-content/40 tracking-tight">No food found.</h2>
                  <button 
                    onClick={() => {setSearchTerm(""); setSortOrder("default")}} 
                    className="mt-6 text-purple-600 font-black hover:text-purple-500 text-sm uppercase tracking-widest underline underline-offset-8"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>

            {/* Pagination */}
            {!loading && totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-20">
                <button
                  onClick={() => setCurrentPage((p) => p - 1)}
                  disabled={currentPage === 1}
                  className="p-4 rounded-2xl bg-base-100 border border-base-300 disabled:opacity-20 hover:bg-base-300 transition-all text-base-content"
                >
                  <ArrowLeft size={20} />
                </button>

                <div className="flex items-center gap-2 p-2 bg-base-100 border border-base-300 rounded-[1.5rem]">
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-12 h-12 rounded-xl text-sm font-black transition-all ${
                        currentPage === i + 1 
                        ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30" 
                        : "text-base-content/40 hover:bg-base-200"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCurrentPage((p) => p + 1)}
                  disabled={currentPage === totalPages}
                  className="p-4 rounded-2xl bg-base-100 border border-base-300 disabled:opacity-20 hover:bg-base-300 transition-all text-base-content rotate-180"
                >
                  <ArrowLeft size={20} />
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default AvailableFoods;