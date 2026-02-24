import { useQuizState } from "@/app/providers/quizProvider";
import { App, Button, Card, Image, Radio } from "antd";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const QuizCard = ({ styles }: { styles: any }) => {
  const [value, setValue] = React.useState("");
  const { message } = App.useApp();
  const router = useRouter();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onChange = (e: any) => {
    setValue(e.target.value);
  };
  const handleClick = () => {
    let points = localStorage.getItem("points");
    if (!points) {
      points = "0";
    }
    if (value === quiz?.answer) {
      message.success("Correct answer! Well done.");
      points = (parseInt(points) + 1).toString();
      localStorage.setItem("points", points);
    } else {
      message.error(`Wrong answer! The correct answer is ${quiz?.answer}`);
    }

    //move to next question
    if (quizzes && quizzes.length > 1) {
      //remove the first quiz from the quizzes array
      quizzes.shift();
      //set the next quiz as the current quiz
      setQuiz(quizzes[0]);
    } else {
      message.info("Quiz completed! Click the button to start a new quiz.");
      //show results
      message.info(`Your final score is ${points} points.`);
      //reset quiz
      setQuiz(undefined);
      //navigate to results page
      router.push("/quiz/results");
    }
  };
  const { quizzes } = useQuizState();
  const [quiz, setQuiz] = useState(quizzes ? quizzes[0] : undefined);

  if (!quiz) {
    return <p>Loading...</p>;
  }
  return (
    <Card
      className={styles.quizCard}
      title={`${quiz.country}`}
      style={{ width: 300 }}
    >
      <Image src={quiz.flag} alt="Question Image" />
      <p>What is the capital of this country?</p>
      <Radio.Group
        style={{
          display: "flex",
          flexDirection: "column",
          marginBottom: "16px",
        }}
        value={value}
        options={quiz.variants.map((variant) => ({
          label: variant,
          value: variant,
        }))}
        onChange={onChange}
      />
      <Button onClick={handleClick} type="primary">
        Submit Answer
      </Button>
    </Card>
  );
};

export default QuizCard;
