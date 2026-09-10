"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/")}
      className="mb-8 px-4 py-2 bg-black text-white rounded-lg 
                 hover:bg-gray-800 transition"
    >
      ← Back to Home
    </button>
  );
}