import React from "react";
import Dropdown from "./Dropdown";
import { Globe, Heart, Search, ShoppingCart } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
    return (
        <div className="sticky inset-0 z-50 w-full p-5 shadow-2xl bg-white flex items-center justify-between">
            {/* Mobile menu on left */}
            <div className="md:hidden flex items-center ml-5">
                <Dropdown />
            </div>

            {/* Logo centered on small screens
            <div className="absolute left-80 md:ml-5 transform -translate-x-1/2 md:static">
                KODU
            </div> */}
            <div className="flex md:static">
                KODU
            </div>


            {/* Desktop menu */}
            <div className="hidden md:flex md:flex-row md:gap-4">
                <Link href="/" className="">
                    Shop
                </Link>
                <Link href="/" className="">
                    Collection
                </Link>
                <Link href="/" className="">
                    About
                </Link>
            </div>

            {/* Icons */}
            <div className="flex items-center gap-2">
                <div className="p-3 hover:bg-green-700 rounded-lg cursor-pointer transform transition-all duration-200 hover:text-white">
                    <Globe className="w-4 h-4" />
                </div>
                <div className="p-3  hover:bg-green-700 rounded-lg cursor-pointer transform transition-all duration-300 hover:text-white">
                    <Search className="w-4 h-4" />
                </div>
                <div className="p-3  hover:bg-green-700 rounded-lg cursor-pointer transform transition-all duration-300 hover:text-white">
                    <Heart className="w-4 h-4" />
                </div>
                <div className="p-3  hover:bg-green-700 rounded-lg cursor-pointer transform transition-all duration-300 hover:text-white">
                    <ShoppingCart className="w-4 h-4" />
                </div>
            </div>
        </div>
    );
};

export default Navbar;
