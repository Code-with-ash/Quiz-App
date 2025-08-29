"use client";

import React, { useEffect, useState } from "react";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

export function InfiniteMovingCardsDemo() {
  return (
    <div className="h-[40rem] rounded-md flex flex-col antialiased bg-white dark:bg-transparent dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
      <InfiniteMovingCards
        items={data}
        direction="right"
        speed="normal"
      />
    </div>
  );
}

const data = [
  {
    name: "Aarav Sharma",
    username: "@quizmaster_aarav",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    feedback: "This quiz app is my daily brain workout! Simple, fast, and super addictive."
  },
  {
    name: "Priya Nair",
    username: "@priyaplays",
    avatar: "https://randomuser.me/api/portraits/women/45.jpg",
    feedback: "The questions are fun and keep me coming back every day. Love the UI!"
  },
  {
    name: "Rohan Gupta",
    username: "@rohan_g",
    avatar: "https://randomuser.me/api/portraits/men/11.jpg",
    feedback: "Feels like I’m learning without even realizing it. 10/10!"
  },
  {
    name: "Neha Kapoor",
    username: "@neha_quizqueen",
    avatar: "https://randomuser.me/api/portraits/women/29.jpg",
    feedback: "The leaderboard makes it so competitive. I’m hooked!"
  },
  {
    name: "Kabir Mehta",
    username: "@kabir_m",
    avatar: "https://randomuser.me/api/portraits/men/54.jpg",
    feedback: "Clean interface, smooth animations, and challenging questions."
  },
  {
    name: "Ananya Rao",
    username: "@ananya_r",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    feedback: "I’ve tried other quiz apps but this one is just more fun and beautiful."
  },
  {
    name: "Vikram Singh",
    username: "@vikramsingh_official",
    avatar: "https://randomuser.me/api/portraits/men/23.jpg",
    feedback: "Perfect balance between easy and hard questions. Keeps my mind sharp!"
  },
  {
    name: "Simran Kaur",
    username: "@simrankaur_xo",
    avatar: "https://randomuser.me/api/portraits/women/14.jpg",
    feedback: "The animations make the quiz so much more engaging. Great job!"
  },
  {
    name: "Aditya Verma",
    username: "@aditya.verma",
    avatar: "https://randomuser.me/api/portraits/men/6.jpg",
    feedback: "Fun, interactive, and way better than scrolling aimlessly."
  },
  {
    name: "Ishita Bansal",
    username: "@ishita_b",
    avatar: "https://randomuser.me/api/portraits/women/48.jpg",
    feedback: "I’ve learned so many new things while just having fun. Genius idea!"
  }
]
