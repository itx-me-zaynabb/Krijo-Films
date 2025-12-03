// src/components/SignIn.jsx
import React from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const navigate = useNavigate();
  const initialValues = { email: "", password: "" };

  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  const handleSubmit = (values, { setSubmitting }) => {
    console.log("Sign In values:", values);
    setSubmitting(false);
    // after sign in, navigate to home (or wherever)
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-900 px-4 py-12">
      <div className="bg-neutral-900 rounded-xl shadow-lg w-full max-w-sm p-6 relative flex flex-col gap-4">
        {/* Close X - behaves like modal close but here navigates home */}
        <button
          onClick={() => navigate(-1)} // go back if possible, else to home
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-lg font-bold"
        >
          X
        </button>

        <img
          src="/images/logo.png"
          alt="Logo"
          className="w-12 h-12 mb-2 mx-auto animate-pulse"
        />

        <h1 className="text-white text-2xl font-bold text-center">Sign In</h1>
        <p className="text-gray-300 text-center text-sm">
          Welcome back! Please enter your details.
        </p>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="flex flex-col gap-3">
              <div className="flex flex-col gap-2">
                <label className="text-white flex items-center gap-2 text-sm">
                  <FaEnvelope className="text-red-600" /> Email
                </label>
                <Field
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full p-2 rounded-md bg-neutral-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <ErrorMessage
                  name="email"
                  component="p"
                  className="text-red-400 text-xs mt-1"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-white flex items-center gap-2 text-sm">
                  <FaLock className="text-red-600" /> Password
                </label>
                <Field
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  className="w-full p-2 rounded-md bg-neutral-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <ErrorMessage
                  name="password"
                  component="p"
                  className="text-red-400 text-xs mt-1"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-md mt-2"
              >
                {isSubmitting ? "Signing in..." : "Sign In"}
              </button>
            </Form>
          )}
        </Formik>

        <p className="text-gray-400 text-sm text-center mt-2">
          Don't have an account?{" "}
          <span
            className="text-red-500 cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
