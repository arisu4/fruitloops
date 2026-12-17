import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import loginService from "../api/auth/loginService";
import { useAuthStore } from "../lib/authStore";

export default function Login() {
  const navigate = useNavigate();

  const login = useAuthStore((state) => state.login);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const data = await loginService(form);

      login(data);

      navigate("/game");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#111] flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-[#1c1c1c] rounded-2xl p-8 shadow-xl">

        <h1 className="text-3xl font-bold text-white text-center">
          FruitLoops
        </h1>

        <p className="text-gray-400 text-center mt-2">
          Welcome back
        </p>

        {error && (
          <div className="bg-red-500/10 text-red-400 p-3 rounded-lg mt-5">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-4 mt-6"
        >

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full bg-[#292929] text-white rounded-lg px-4 py-3 outline-none"
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full bg-[#292929] text-white rounded-lg px-4 py-3 outline-none"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 rounded-lg"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-gray-400 text-center mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-yellow-400"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}