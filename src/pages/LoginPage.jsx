import React, { useState } from "react";
import { Eye, EyeOff, CheckCircle2, TrendingUp } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import AuthLayout from "../components/AuthLayout";
import { useDispatch } from "react-redux";
import { login } from "../store/authActions";
import FormInput from "../components/ui/FormInput";

const LoginLeft = () => (
  <>
    <div
      className="absolute inset-0 opacity-[0.4]"
      style={{
        backgroundImage: "radial-gradient(#5850EC 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    ></div>
    <div className="relative z-10">
      <div className="flex items-center gap-3 mb-10">
        <CheckCircle2 className="w-10 h-10 text-[#5850EC]" strokeWidth={3} />
        <span className="text-3xl font-extrabold text-[#2D3748]">TaskFlow</span>
      </div>
      <h1 className="text-5xl font-black text-[#1A202C] leading-tight mb-6">
        Master your workflow,
        <br />
        one task at a time.
      </h1>
      <p className="text-xl text-[#4A5568] font-medium italic mb-12 max-w-md">
        "Productivity is being able to do things that you were never able to do
        before."
      </p>
      <div className="bg-white p-6 rounded-2xl shadow-xl shadow-indigo-100 max-w-sm">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-[#EEF2FF] p-3 rounded-xl">
            <TrendingUp className="w-6 h-6 text-[#5850EC]" />
          </div>
          <div>
            <p className="font-bold text-[#1A202C]">Trusted by 10k+ Teams</p>
            <p className="text-sm text-slate-500">
              Join the productivity revolution
            </p>
          </div>
        </div>
        <div className="flex -space-x-3">
          {[1, 2, 3].map((i) => (
            <img
              key={i}
              className="w-10 h-10 rounded-full border-4 border-white"
              src={`https://i.pravatar.cc/100?img=${i + 10}`}
              alt="user"
            />
          ))}
          <div className="w-10 h-10 rounded-full bg-[#5850EC] border-4 border-white flex items-center justify-center text-[10px] font-bold text-white">
            +12k
          </div>
        </div>
      </div>
    </div>
  </>
);

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const dispatch = useDispatch();

  const loginUser = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await api.post("/users/login", { email, password });
      const user = res.data.data.user;
      dispatch(login(user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout leftContent={<LoginLeft />}>
      <h2 className="text-4xl font-bold text-[#1A202C] mb-2">Welcome back</h2>
      <p className="text-slate-500 mb-8">
        Please enter your details to sign in to your account.
      </p>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-bold animate-in fade-in zoom-in-95">
          {error}
        </div>
      )}

      <form className="space-y-6" onSubmit={loginUser}>
        <FormInput
          id="email"
          label="Email Address"
          type="email"
          required
          placeholder="name@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div>
          <div className="flex justify-between mb-2">
            <label htmlFor="password" className="text-sm font-bold text-slate-700">
              Password
            </label>
            <span className="text-sm font-bold text-[#5850EC] hover:underline cursor-pointer">
              Forgot password?
            </span>
          </div>
          <FormInput
            id="password"
            type={showPassword ? "text" : "password"}
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            }
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 bg-[#5850EC] hover:bg-[#4338CA] text-white font-bold rounded-xl shadow-lg shadow-indigo-100 transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
        >
          {isLoading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="text-center mt-8 text-slate-600">
        Don't have an account?{" "}
        <Link to="/signup" className="text-[#5850EC] font-bold hover:underline">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
};

export default LoginPage;
