"use client";

import { useRouter } from "next/navigation";

export default function Howmany() {
  const router = useRouter();
  const handleClick = (count) => {
    router.push(`/quiz?numberofquestions=${count}`);
  };

  return (
    <div className="w-full h-screen bg-[linear-gradient(135deg,#6366F1,#F472B6,#10B981)] flex flex-col items-center justify-center text-white">
      <h1 className="text-center text-white text-5xl">
        How many questions do you wanna answer? 🤓
      </h1>

      <div className="flex gap-10 mt-10">
        {[5, 10, 15, 20].map((count) => (
          <button
            key={count}
            onClick={() => handleClick(count)}
            className="px-6 py-3 bg-white text-gray-800 rounded-lg shadow-md hover:bg-gray-100"
          >
            {count} Questions
          </button>
        ))}
      </div>
    </div>
  );
}
