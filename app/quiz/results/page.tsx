"use client";
import React, { useState } from "react";

const QuizResults = () => {
  const [points, setPoints] = useState<string | null>(() => {
    // Access localStorage only on the client side during initialization
    if (typeof window !== "undefined") {
      return localStorage.getItem("points");
    }
    return null;
  });

  return <div>Your points: {points || 0}</div>;
};

export default QuizResults;
