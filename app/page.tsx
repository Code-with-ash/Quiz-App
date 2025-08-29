import Image from "next/image";
import Link from "next/link";
import { InfiniteMovingCardsDemo } from "./components/Card";
export default function Home() {
  return (
   <div className="w-full h-screen bg-[linear-gradient(135deg,#6366F1,#F472B6,#10B981)] flex flex-col items-center justify-center text-white">
    <h1 className="text-5xl font-bold text-center pt-20 ">Test Your Brain — Play Fun Quizzes</h1>
    <div className="text-2xl text-center mt-20">Answer quick questions, challenge friends, and climb the leaderboard.</div>

    <Link
      href="/howmany"
      className="mt-10 px-6 py-3 bg-white text-gray-800 rounded-lg shadow-md hover:bg-gray-100"
    >
      Start Quiz
    </Link>
    <InfiniteMovingCardsDemo/>
   </div>
  );
}
