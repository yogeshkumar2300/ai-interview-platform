import Card from "../common/Card";
import Input from "../common/Input";
import Button from "../common/Button";

const LoginForm = () => {
  return (
    <Card>
      <div className="space-y-6">

        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Welcome Back
          </h1>

          <p className="mt-2 text-slate-500">
            Sign in to continue
          </p>
        </div>

        <Input
          label="Email"
          type="email"
          placeholder="Enter your email"
        />

        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
        />

        <Button>
          Login
        </Button>

      </div>
    </Card>
  );
};

export default LoginForm;