'use client';
import Link from "next/link";
export default function Navbar() {
    return (
        <nav className="w-[99vw] h-16 bg-gray-800 flex items-center justify-between px-4">
            <div className="text-white font-bold text-lg">1Fi Full Stack</div>
            <div className="flex space-x-4">
                <Link href="/" className="text-white hover:text-gray-300">Home</Link>

            </div>
        </nav>
    )
}