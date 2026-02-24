"use client";
import { Button, Card, Radio, Space, Progress, Spin } from "antd";
import React, { useState } from "react";
import { useStyles } from "./style/style";
import QuizCard from "@/components/QuizCard";
import { useQuizAction, useQuizState } from "../providers/quizProvider";
import { RadioChangeEvent } from "antd";

type QuizType = "capital" | "country";

const Quiz = () => {
  const { styles } = useStyles();
  const { quizzes, isPending } = useQuizState();
  const { getQuizzes } = useQuizAction();
  const [quizType, setQuizType] = useState<QuizType>("capital");
  const [amount, setAmount] = useState<number>(5);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);

  const handleStartQuiz = () => {
    setCurrentQuestion(0);
    getQuizzes(quizType, amount);
  };

  const handleTypeChange = (e: RadioChangeEvent) => {
    setQuizType(e.target.value as QuizType);
  };

  const handleAmountChange = (e: RadioChangeEvent) => {
    setAmount(e.target.value as number);
  };

  const progress = quizzes
    ? Math.round((currentQuestion / quizzes.length) * 100)
    : 0;

  if (isPending) {
    return (
      <div className={styles.quizContainer}>
        <Card className={styles.quizCard}>
          <Spin size="large" />
        </Card>
      </div>
    );
  }

  return (
    <div className={styles.quizContainer}>
      {quizzes && quizzes.length > 0 ? (
        <>
          <div style={{ width: "100%", maxWidth: 400, marginBottom: 16 }}>
            <Space style={{ width: "100%", justifyContent: "space-between" }}>
              <span>
                Question {currentQuestion + 1} of {quizzes.length}
              </span>
              <span>{progress}%</span>
            </Space>
            <Progress percent={progress} status="active" />
          </div>
          <QuizCard styles={styles} />
          <Button
            onClick={() => {
              setCurrentQuestion(0);
              getQuizzes(quizType, amount);
            }}
            style={{ marginTop: 16 }}
          >
            Restart Quiz
          </Button>
        </>
      ) : (
        <>
          <h1 className={styles.quizTitle}>Countries Quiz</h1>
          <p>Test your knowledge of countries and capitals!</p>

          <Card style={{ width: 400, marginBottom: 24 }}>
            <Space direction="vertical" style={{ width: "100%" }}>
              <div>
                <label>Quiz Type:</label>
                <Radio.Group
                  value={quizType}
                  onChange={handleTypeChange}
                  style={{ marginTop: 8 }}
                >
                  <Radio value="capital">Capital Quiz</Radio>
                  <Radio value="country">Country Quiz</Radio>
                </Radio.Group>
              </div>

              <div>
                <label>Number of Questions:</label>
                <Radio.Group
                  value={amount}
                  onChange={handleAmountChange}
                  style={{ marginTop: 8 }}
                >
                  <Radio value={5}>5</Radio>
                  <Radio value={10}>10</Radio>
                  <Radio value={15}>15</Radio>
                  <Radio value={20}>20</Radio>
                </Radio.Group>
              </div>
            </Space>
          </Card>

          <Button onClick={handleStartQuiz} type="primary" size="large">
            Start Quiz
          </Button>
        </>
      )}
    </div>
  );
};

export default Quiz;
