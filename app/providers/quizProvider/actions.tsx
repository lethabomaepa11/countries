import  { createAction } from "redux-actions";
import { IQuiz, IQuizStateContext } from "./context";

export enum QuizStateEnums {
    GET_QUIZ_PENDING = "GET_QUIZ_PENDING",
    GET_QUIZ_SUCCESS = "GET_QUIZ_SUCCESS",
    GET_QUIZ_ERROR = "GET_QUIZ_ERROR",
    GET_QUIZZES_PENDING = "GET_QUIZZES_PENDING",
    GET_QUIZZES_SUCCESS = "GET_QUIZZES_SUCCESS",
    GET_QUIZZES_ERROR = "GET_QUIZZES_ERROR"
}

//implementation of actions
export const getQuizPending = createAction<IQuizStateContext>(
    QuizStateEnums.GET_QUIZ_PENDING,
    () => ({ isPending: true, isSuccess: false, isError: false })
)
export const getQuizSuccess = createAction<IQuizStateContext, IQuiz>(
    QuizStateEnums.GET_QUIZ_SUCCESS,
    (quiz: IQuiz) => ({ isPending: false, isSuccess: true, isError: false, quiz })
)
export const getQuizError = createAction<IQuizStateContext>(
    QuizStateEnums.GET_QUIZ_ERROR,
    () => ({ isPending: false, isSuccess: false, isError: true })
)

export const getQuizzesPending = createAction<IQuizStateContext>(
    QuizStateEnums.GET_QUIZZES_PENDING,
    () => ({ isPending: true, isSuccess: false, isError: false })
)
export const getQuizzesSuccess = createAction<IQuizStateContext, IQuiz[]>(
    QuizStateEnums.GET_QUIZZES_SUCCESS,
    (quizzes: IQuiz[]) => ({ isPending: false, isSuccess: true, isError: false,  quizzes })
)
export const getQuizzesError = createAction<IQuizStateContext>(
    QuizStateEnums.GET_QUIZZES_ERROR,
    () => ({ isPending: false, isSuccess: false, isError: true })
)