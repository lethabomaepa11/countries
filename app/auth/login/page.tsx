"use client";
import { Button, Card, Form, Input, App } from "antd";
import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthAction, useAuthState } from "@/app/providers/authProvider";

const Login = () => {
  const router = useRouter();
  const { message } = App.useApp();
  const { login } = useAuthAction();
  const { isPending, isSuccess, isError } = useAuthState();

  const onFinish = async (values: { email: string; password: string }) => {
    login(values.email, values.password);
  };

  React.useEffect(() => {
    if (isSuccess) {
      message.success("Login successful!");
      router.push("/quiz");
    }
    if (isError) {
      message.error("Login failed. Please check your credentials.");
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
      <Card title="Login" style={{ width: 400 }}>
        <Form
          name="login"
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
        >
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
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password placeholder="Enter your password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={isPending} block>
              Login
            </Button>
          </Form.Item>

          <div style={{ textAlign: "center" }}>
            Don&apos;t have an account?{" "}
            <Link href="/auth/register">Register here</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
