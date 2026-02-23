import { getAxiosInstance } from "@/app/utils/axiosInstance"
import { useReducer } from "react";
import { QuizReducer } from "./reducer";
import { INITIAL_STATE } from "./context";
import { getQuizError, getQuizPending, getQuizSuccess, getQuizzesError, getQuizzesPending, getQuizzesSuccess, QuizStateEnums } from "./actions";

export const QuizProvider = ({children}: {children: React.ReactNode}) => {
    const instance = getAxiosInstance();
    const [state, dispatch] = useReducer(QuizReducer, INITIAL_STATE);

    const getQuizzes = async (type: "capital" | "country", amount: number = 10) => {
        dispatch(getQuizzesPending());

        await instance.get(`/${type}-quiz?amount=${amount}`)
            .then(response => {
                dispatch(getQuizzesSuccess(response.data));
            })
            .catch(error => {
                dispatch(getQuizzesError());
            });
    }

    const getQuiz = async (type: "capital" | "country") => {
        dispatch(getQuizPending());

        await instance.get(`/${type}-quiz`)
            .then(response => {
                dispatch(getQuizSuccess(response.data[0]));
            })
            .catch(error => {
                dispatch(getQuizError());
            });
    }

}