"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/">
          <p className="text-2xl font-bold text-gray-800">Quiz Pro</p>
        </Link>
      </div>
    </header>
  );
}
