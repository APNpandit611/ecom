"use client";
import { LucideHamburger, MenuIcon, X } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

const Dropdown = () => {
    const [open, setOpen] = useState(false);

    // const handleLinkClick = () => {
    //     setOpen(false); // Close the menu
    // };
    return (
        <div className="relative right-5">
            <button onClick={() => setOpen(!open)} className="cursor-pointer">
                <MenuIcon
                    className={`w-5 h-5 absolute inset-0 transition-all duration-300 ${
                        open
                            ? "opacity-0 rotate-90 scale-50"
                            : "opacity-100 rotate-0 scale-100"
                    }`}
                />
                <X
                    className={`absolute inset-0 transition-all duration-300 w-5 h-5 ${
                        open
                            ? "opacity-100 rotate-0 scale-100"
                            : "opacity-0 -rotate-90 scale-50"
                    }`}
                />
            </button>

            <div
                className={` max-w-7xl mx-auto 
                    fixed right-0 w-full bg-white shadow-lg border-b border-gray-300 z-50
                    transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
                    overflow-hidden dark:bg-primary
                    ${
                        open
                            ? "top-[50px] max-h-96 opacity-100"
                            : "top-[50px] max-h-0 opacity-0"
                    }
                `}
            >
                <div
                    className={`
                        p-4 transition-all duration-300 px-8 mb-1
                        ${open ? "translate-y-0" : "-translate-y-4"}
                    `}
                >
                    <Link
                        href="/"
                        className="block py-3 font-mono text-gray-800 hover:text-green-500 transition-colors duration-300 underline"
                    >
                        Shop
                    </Link>
                    <Link
                        href="/"
                        className="block py-3 font-mono text-gray-800 hover:text-green-500 transition-colors duration-300 underline"
                    >
                        Collection
                    </Link>
                    <Link
                        href="/"
                        className="block py-3 font-mono text-gray-800 hover:text-green-500 transition-colors duration-300 underline"
                    >
                        About
                    </Link>
                    
                </div>
            </div>
        </div>
    );
};

export default Dropdown;
