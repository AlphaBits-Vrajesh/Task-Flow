import React, { useState } from "react";
import {
  Users,
  BarChart2,
  Shield,
  CheckCircle2,
  Eye,
  EyeOff,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import api from "../api/axios";
import { useDispatch } from "react-redux";
import { login } from "../store/authActions";
import FormInput from "../components/ui/FormInput";

const SignupLeft = () => (
  <>
    <div
      className="absolute inset-0 opacity-[0.4]"
      style={{
        backgroundImage: "radial-gradient(#5850EC 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    ></div>
    <div className="relative z-10">
      <div className="flex items-center gap-3 mb-16">
        <CheckCircle2 className="w-10 h-10 text-[#5850EC]" strokeWidth={3} />
        <span className="text-2xl font-bold text-[#1A202C]">TaskFlow</span>
      </div>
      <h1 className="text-5xl font-black text-[#1A202C] leading-tight mb-8">
        Master your time,
        <br />
        achieve your goals.
      </h1>
      <p className="text-lg text-slate-600 mb-12 max-w-sm">
        Join 50,000+ teams who use TaskFlow to streamline their workflows and
        ship faster.
      </p>

      <div className="space-y-8">
        {[
          {
            icon: <Users className="text-white w-6 h-6" />,
            title: "Collaborate with teams",
            desc: "Share tasks, assign roles, and keep everyone on the same page.",
            color: "bg-indigo-500",
          },
          {
            icon: <BarChart2 className="text-white w-6 h-6" />,
            title: "Detailed Analytics",
            desc: "Track productivity trends and get deep insights into metrics.",
            color: "bg-indigo-600",
          },
          {
            icon: <Shield className="text-white w-6 h-6" />,
            title: "Enterprise Security",
            desc: "Your data is safe with bank-grade encryption and controls.",
            color: "bg-blue-600",
          },
        ].map((item, idx) => (
          <div key={idx} className="flex gap-5">
            <div className={`${item.color} p-3 rounded-xl shrink-0 h-fit`}>
              {item.icon}
            </div>
            <div>
              <h4 className="font-bold text-[#1A202C] mb-1">{item.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </>
);

const SignupPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const signupUser = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await api.post("/users/signup", {
        name,
        email,
        password,
        passwordConfirm,
      });
      const user = res.data.data.user;
      dispatch(login(user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout leftContent={<SignupLeft />}>
      {/* Top Header */}
      <div className="absolute top-8 right-8 text-sm">
        <span className="text-slate-500">Already have an account?</span>{" "}
        <Link to="/login" className="text-[#5850EC] font-bold">
          Log In
        </Link>
      </div>

      <h2 className="text-4xl font-bold text-[#1A202C] mb-6">Create account</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-bold animate-in fade-in zoom-in-95">
          {error}
        </div>
      )}

      <form className="space-y-5" onSubmit={signupUser}>
        <FormInput
          id="name"
          label="Full Name"
          type="text"
          placeholder="John Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <FormInput
          id="email"
          label="Email address"
          type="email"
          placeholder="name@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password Field */}
        <div>
          <div className="flex justify-between mb-2">
            <label htmlFor="password" className="text-sm font-bold text-slate-700">
              Password
            </label>
            <span className="text-[10px] font-bold text-[#5850EC]">Strong</span>
          </div>
          <FormInput
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
          />
          {/* Password Strength Meter */}
          <div className="flex gap-1 mt-2">
            <div className="h-1 w-full bg-[#5850EC] rounded-full"></div>
            <div className="h-1 w-full bg-[#5850EC] rounded-full"></div>
            <div className="h-1 w-full bg-[#5850EC] rounded-full"></div>
            <div className="h-1 w-full bg-slate-200 rounded-full"></div>
          </div>
          <p className="text-[10px] text-slate-400 mt-2 font-medium">
            Minimum 8 characters with at least one number.
          </p>
        </div>

        {/* Confirm Password Field */}
        <FormInput
          id="passwordConfirm"
          label="Confirm Password"
          type={showConfirmPassword ? "text" : "password"}
          placeholder="••••••••"
          value={passwordConfirm}
          onChange={(e) => setPasswordConfirm(e.target.value)}
          rightElement={
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="text-slate-400 hover:text-slate-600"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
        />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 bg-[#5850EC] text-white font-bold rounded-xl shadow-lg shadow-indigo-100 mt-2 hover:bg-[#4338CA] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isLoading ? "Creating account..." : "Create Account"}
        </button>
      </form>

      <div className="relative my-8 text-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-100"></div>
        </div>
        <span className="relative px-4 bg-white text-slate-400 font-bold text-[10px] uppercase tracking-widest">
          OR
        </span>
      </div>

      <button className="w-full py-3 px-4 border border-slate-200 rounded-xl flex items-center justify-center gap-3 font-medium text-slate-700 hover:bg-slate-50 transition-all">
        <img
          src="https://www.svgrepo.com/show/475656/google-color.svg"
          className="w-5 h-5"
          alt="google"
        />
        Sign up with Google
      </button>

      {/* Footer Links */}
      <div className="mt-12 flex justify-center gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
        <a href="#" className="hover:text-slate-600">Help Center</a>
        <a href="#" className="hover:text-slate-600">Privacy</a>
        <a href="#" className="hover:text-slate-600">Terms</a>
        <a href="#" className="hover:text-slate-600">Status</a>
      </div>
    </AuthLayout>
  );
};

export default SignupPage;
