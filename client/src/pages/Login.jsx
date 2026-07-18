import Branding from "../components/auth/Branding";
import LoginForm from "../components/auth/LoginForm";

const Login = () => {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="grid min-h-screen lg:grid-cols-[1.2fr_1fr]">

        <Branding />

        <div className="flex items-center justify-center p-8">
          <div className="w-full max-w-lg">
            <LoginForm />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;