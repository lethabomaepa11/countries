import { createStyles, css } from "antd-style";



export const useStyles = createStyles(({ token }) => ({
    quizContainer: css`
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100vh;
        background-color: ${token.colorBgContainer};
        color: ${token.colorText};
        padding: 24px;
        gap: 16px;
        background-color: ${token["geekblue-2"]};
    `,
    quizTitle: css`
        font-size: 24px;
        margin-bottom: 16px;
    `,
    quizCard: css`
        width: 600px;
        background-color: ${token.colorBgElevated};
        border-radius: 8px;
        box-shadow: ${token.boxShadow};
        padding: 16px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
    `,
}))