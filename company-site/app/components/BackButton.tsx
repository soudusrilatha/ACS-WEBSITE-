"use client";

import { useRouter } from "next/navigation";

export default function BackButton({
  label = "Back to Home",
  href = "/",
}: {
  label?: string;
  href?: string;
}) {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push(href)}
      className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-xl 
                 border border-gray-200 shadow-sm hover:bg-gray-50 hover:text-blue-600 hover:border-blue-300 transition"
    >
      ← {label}
    </button>
  );
}