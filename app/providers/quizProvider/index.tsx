"use client";
import { getAxiosInstance } from "@/utils/axiosInstance";
import { useContext, useReducer } from "react";
import { QuizReducer } from "./reducer";
import { INITIAL_STATE } from "./context";
import {
  getQuizError,
  getQuizPending,
  getQuizSuccess,
  getQuizzesError,
  getQuizzesPending,
  getQuizzesSuccess,
} from "./actions";
import { QuizStateContext, QuizActionContext } from "./context";

export const QuizProvider = ({ children }: { children: React.ReactNode }) => {
  const instance = getAxiosInstance();
  const [state, dispatch] = useReducer(QuizReducer, INITIAL_STATE);

  const getQuizzes = async (
    type: "capital" | "country",
    amount: number = 10,
  ) => {
    dispatch(getQuizzesPending());

    await instance
      .get(`/${type}-quiz?amount=${amount}`)
      .then((response) => {
        dispatch(getQuizzesSuccess(response.data));
      })
      .catch((error) => {
        dispatch(getQuizzesError());
      });
  };

  const getQuiz = async (type: "capital" | "country") => {
    dispatch(getQuizPending());

    await instance
      .get(`/${type}-quiz`)
      .then((response) => {
        dispatch(getQuizSuccess(response.data[0]));
      })
      .catch((error) => {
        dispatch(getQuizError());
      });
  };

  return (
    <QuizStateContext.Provider value={state}>
      <QuizActionContext.Provider value={{ getQuiz, getQuizzes }}>
        {children}
      </QuizActionContext.Provider>
    </QuizStateContext.Provider>
  );
};

export const useQuizState = () => {
  const context = useContext(QuizStateContext);
  if (!context) {
    throw new Error("useQuizState must be used within a QuizProvider");
  }
  return context;
};

export const useQuizAction = () => {
  const context = useContext(QuizActionContext);
  if (!context) {
    throw new Error("useQuizAction must be used within a QuizProvider");
  }
  return context;
};
