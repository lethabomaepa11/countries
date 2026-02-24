"use client";
import { Button, Card, Form, Input, App } from "antd";
import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthAction, useAuthState } from "@/app/providers/authProvider";

const Register = () => {
  const router = useRouter();
  const { message } = App.useApp();
  const { register } = useAuthAction();
  const { isPending, isSuccess, isError } = useAuthState();

  const onFinish = async (values: {
    email: string;
    password: string;
    name?: string;
  }) => {
    register(values.email, values.password, values.name);
  };

  React.useEffect(() => {
    if (isSuccess) {
      message.success("Registration successful!");
      router.push("/quiz");
    }
    if (isError) {
      message.error("Registration failed. Please try again.");
    }
  }, [isSuccess, isError, message, router]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f0f2f5",
      }}
    >
      <Card title="Register" style={{ width: 400 }}>
        <Form
          name="register"
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: false, message: "Please input your name!" }]}
          >
            <Input placeholder="Enter your name" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please input your email!" },
              { type: "email", message: "Please enter a valid email!" },
            ]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[
              { required: true, message: "Please input your password!" },
              { min: 6, message: "Password must be at least 6 characters!" },
            ]}
          >
            <Input.Password placeholder="Enter your password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={isPending}>
              Register
            </Button>
          </Form.Item>

          <div style={{ textAlign: "center" }}>
            Already have an account? <Link href="/auth/login">Login here</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default Register;
