"use client";
import { createContext } from "react";

export interface IQuiz {
  flag: string;
  variants: string[];
  answer: string;
  country?: string;
}

export interface IQuizStateContext {
  isPending: boolean;
  isSuccess: boolean;
  isError: boolean;
  quiz?: IQuiz;
  quizzes?: IQuiz[];
}

export interface IQuizActionContext {
  getQuiz: (type: "capital" | "country") => void;
  getQuizzes: (type: "capital" | "country", amount: number) => void;
}
export const INITIAL_STATE: IQuizStateContext = {
  isPending: false,
  isSuccess: false,
  isError: false,
};
export const QuizStateContext = createContext<IQuizStateContext>(INITIAL_STATE);
export const QuizActionContext = createContext<IQuizActionContext>({
  getQuiz: () => {},
  getQuizzes: () => {},
});
