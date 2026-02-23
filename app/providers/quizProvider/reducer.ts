import { handleActions } from "redux-actions";
import { INITIAL_STATE, IQuizStateContext } from "./context";
import { QuizStateEnums } from "./actions";

export const QuizReducer = handleActions<IQuizStateContext, IQuizStateContext>(
    {
        [QuizStateEnums.GET_QUIZ_PENDING]: (state, { payload }) => ({ ...state, ...payload }),
        [QuizStateEnums.GET_QUIZ_SUCCESS]: (state, { payload }) => ({ ...state, ...payload }),
        [QuizStateEnums.GET_QUIZ_ERROR]: (state, { payload }) => ({ ...state, ...payload }),
        [QuizStateEnums.GET_QUIZZES_PENDING]: (state, { payload }) => ({ ...state, ...payload }),
        [QuizStateEnums.GET_QUIZZES_SUCCESS]: (state, { payload }) => ({ ...state, ...payload }),
        [QuizStateEnums.GET_QUIZZES_ERROR]: (state, { payload }) => ({ ...state, ...payload }),
    },
    INITIAL_STATE
)