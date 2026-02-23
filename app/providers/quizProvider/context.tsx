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
    quizze?: IQuiz[];
}

export interface IQuizActionContext {
    getQuiz: () => void;
    getQuizzes: () => void;
}
export const INITIAL_STATE: IQuizStateContext = {
    isPending: false,
    isSuccess: false,
    isError: false
};
export const QuizStateContext = createContext<IQuizStateContext>(INITIAL_STATE); 
export const QuizActionContext = createContext<IQuizActionContext>(undefined);