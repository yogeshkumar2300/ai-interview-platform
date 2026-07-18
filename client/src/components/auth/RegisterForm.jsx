import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
} from "lucide-react";

import Card from "../common/Card";
import Input from "../common/Input";
import Button from "../common/Button";

const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <Card>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
      >
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-800">
            Create Account
          </h1>

          <p className="mt-2 text-slate-500">
            Create your account and start practicing today
          </p>
        </div>

        <Input
          label="Full Name"
          placeholder="Enter your full name"
          leftIcon={<User size={18} />}
          error={errors.name?.message}
          {...register("name", {
            required: "Full name is required",
          })}
        />

        <Input
          label="Email"
          type="email"
          placeholder="Enter your email"
          leftIcon={<Mail size={18} />}
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Enter a valid email",
            },
          })}
        />

        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Create a password"
          leftIcon={<Lock size={18} />}
          error={errors.password?.message}
          rightIcon={
            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          }
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message:
                "Password must be at least 8 characters",
            },
          })}
        />

        <Input
          label="Confirm Password"
          type={
            showConfirmPassword
              ? "text"
              : "password"
          }
          placeholder="Confirm your password"
          leftIcon={<Lock size={18} />}
          error={errors.confirmPassword?.message}
          rightIcon={
            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
            >
              {showConfirmPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          }
          {...register("confirmPassword", {
            required: "Confirm your password",
            validate: (value) =>
              value === password ||
              "Passwords do not match",
          })}
        />

        <Button type="submit">
          Create Account
        </Button>

        <p className="text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-blue-600 hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </Card>
  );
};

export default RegisterForm;