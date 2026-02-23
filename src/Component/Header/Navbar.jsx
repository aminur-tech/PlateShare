import React, { useContext, useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom'; // Fixed import to 'react-router-dom'
import { AuthContext } from '../../Providers/AuthContext';
import { LogIn, LogOut, Menu, Sun, Moon } from 'lucide-react';


const Navbar = () => {
    const { user, logOut } = useContext(AuthContext);
    const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

    // Theme Toggle Logic
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
        document.documentElement.setAttribute("data-theme", theme === "dark" ? "light" : "dark");
    };

    const handleLogout = () => {
        logOut();
    };

    const links = (
        <>
            {[
                { path: "/", label: "Home" },
                { path: "/available-foods", label: "Available Foods" },
                { path: "/about", label: "About" },
                { path: "/volunteer", label: "Volunteer" },
            ].map((item, idx) => (
                <NavLink
                    key={idx}
                    to={item.path}
                    className={({ isActive }) =>
                        `px-4 py-2 font-medium transition-all duration-300 relative group ${isActive
                            ? "text-purple-600"
                            : "text-base-content hover:text-purple-600"
                        }`
                    }
                >
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 group-hover:w-full transition-all duration-300"></span>
                </NavLink>
            ))}

            {user && (
                <NavLink
                    to="/dashboard/home"
                    className={({ isActive }) =>
                        `px-4 py-2 font-medium transition-all duration-300 relative group ${isActive
                            ? "text-purple-600"
                            : "text-base-content hover:text-purple-600"
                        }`
                    }
                >
                    Dashboard
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 group-hover:w-full transition-all duration-300"></span>
                </NavLink>
            )}
        </>
    );

    return (
        <div className="navbar backdrop-blur-sm sticky top-0 z-50 text-base-content/90">
            <div className="navbar md:w-11/12 mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <Menu size={20} className="text-base-content/90" />
                        </div>
                        <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-xl mt-3 w-52 p-2 shadow-lg z-[1]">
                            {links}
                        </ul>
                    </div>

                    <NavLink to="/">
                        <div className="flex gap-2 items-center text-2xl font-bold tracking-wider hover:scale-105 transition-transform">
                            <img src="https://i.ibb.co/HL8J61bT/Plate-Share-removebg-preview.png" alt="Logo" className="hidden w-10 h-10" />
                            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                                PlateShare
                            </span>
                        </div>
                    </NavLink>
                </div>

                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal space-x-2">{links}</ul>
                </div>

                <div className="navbar-end space-x-3">
                    {/* MODE TOGGLE BUTTON */}
                    <button
                        onClick={toggleTheme}
                        className="btn btn-ghost btn-circle text-purple-600 hover:bg-purple-50 dark:hover:bg-gray-800"
                    >
                        {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
                    </button>

                    {user ? (
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar hover:ring-2 hover:ring-purple-400 transition-all">
                                <div className="w-10 rounded-full ring ring-purple-300/50">
                                    <img src={user?.photoURL} alt="User" />
                                </div>
                            </div>
                            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-lg bg-base-100 rounded-xl w-52">
                                <li><Link to="/dashboard/add-food">Add Food</Link></li>
                                <li><Link to="/dashboard/manage-my-foods">Manage My Foods</Link></li>
                                <li className="border-t mt-2 pt-2">
                                    <button onClick={handleLogout} className="text-red-500 flex items-center gap-2">
                                        <LogOut size={16} /> Log Out
                                    </button>
                                </li>
                            </ul>
                        </div>
                    ) : (
                        <Link
                            to="/auth/login"
                            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold rounded-lg hover:shadow-lg hover:opacity-90 transition-all flex gap-2 items-center"
                        >
                            <LogIn size={18} /> Login
                        </Link>
                    )}
                </div>
            </div>

        </div>
    );
};

export default Navbar;