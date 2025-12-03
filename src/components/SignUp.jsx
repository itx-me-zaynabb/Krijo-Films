// src/components/SignUp.jsx
import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();

  const initialValues = {
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  };

  const validationSchema = Yup.object({
    fullName: Yup.string().required("Full name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Please confirm your password"),
  });

  const handleSubmit = (values, { setSubmitting }) => {
    console.log("Sign Up values:", values);
    setSubmitting(false);
    // after signup, navigate to sign in or home
    navigate("/signin");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-900 px-4 py-12">
      <div className="bg-neutral-900 rounded-xl shadow-lg w-full max-w-sm p-6 relative flex flex-col gap-4">
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-lg font-bold"
        >
          X
        </button>

        <h1 className="text-white text-2xl font-bold text-center">Sign Up</h1>
        <p className="text-gray-300 text-center text-sm">
          Join Krijo Films for free
        </p>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="flex flex-col gap-3">
              <Field
                name="fullName"
                type="text"
                placeholder="Full Name"
                className="w-full p-2 rounded-md bg-neutral-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <ErrorMessage
                name="fullName"
                component="p"
                className="text-red-400 text-xs mt-1"
              />

              <Field
                name="email"
                type="email"
                placeholder="Email"
                className="w-full p-2 rounded-md bg-neutral-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <ErrorMessage
                name="email"
                component="p"
                className="text-red-400 text-xs mt-1"
              />

              <Field
                name="password"
                type="password"
                placeholder="Password"
                className="w-full p-2 rounded-md bg-neutral-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <ErrorMessage
                name="password"
                component="p"
                className="text-red-400 text-xs mt-1"
              />

              <Field
                name="confirmPassword"
                type="password"
                placeholder="Confirm Password"
                className="w-full p-2 rounded-md bg-neutral-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <ErrorMessage
                name="confirmPassword"
                component="p"
                className="text-red-400 text-xs mt-1"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-md mt-2"
              >
                {isSubmitting ? "Signing up..." : "Sign Up"}
              </button>
            </Form>
          )}
        </Formik>

        <p className="text-gray-400 text-sm text-center mt-2">
          Already have an account?{" "}
          <span
            className="text-red-500 cursor-pointer"
            onClick={() => navigate("/signin")}
          >
            Sign In
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
