import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Lock } from "lucide-react";

import Card from "../common/Card";
import Input from "../common/Input";
import Button from "../common/Button";

const ResetPasswordForm = () => {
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
            Reset Password
          </h1>

          <p className="mt-2 text-slate-500">
            Create a strong password for your account.
          </p>
        </div>

        <Input
          label="New Password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter new password"
          leftIcon={<Lock size={18} />}
          error={errors.password?.message}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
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
              message: "Password must be at least 8 characters",
            },
          })}
        />

        <Input
          label="Confirm Password"
          type={
            showConfirmPassword ? "text" : "password"
          }
          placeholder="Confirm new password"
          leftIcon={<Lock size={18} />}
          error={errors.confirmPassword?.message}
          rightIcon={
            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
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
            required: "Please confirm your password",
            validate: (value) =>
              value === password ||
              "Passwords do not match",
          })}
        />

        <Button type="submit">
          Reset Password
        </Button>

        <div className="text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors"
          >
            ← Back to Login
          </Link>
        </div>
      </form>
    </Card>
  );
};

export default ResetPasswordForm;