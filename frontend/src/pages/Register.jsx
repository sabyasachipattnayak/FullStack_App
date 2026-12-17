import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    age: "",
    email: "",
    gender: "",
    password: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleForm = async (e) => {
    e.preventDefault();

    try {
        const { data } = await axios.post(
            "http://localhost:8090/v1/register",
            formData
        );

        toast.success(data?.message || "Registration successful!", {
            position: "top-center"
        });

        setFormData({
            username: "",
            age: "",
            email: "",
            gender: "",
            password: ""
        });

    } catch (error) {
        console.log("Registration Error:", error);

        toast.error(
            error.response?.data?.message || "Registration failed!",
            { position: "top-center" }
        );
    }
};

  return (
    <div className="min-h-screen flex bg-slate-50">

      {/* Left Section */}
      <div
        className="hidden lg:flex w-1/2 bg-gradient-to-br
        from-purple-700 via-purple-600 to-pink-500
        relative overflow-hidden items-center justify-center p-16"
      >
        <div className="absolute w-96 h-96 bg-blue-600/30
          rounded-full blur-3xl -top-20 -left-20" />

        <div className="absolute w-96 h-96 bg-indigo-500/20
          rounded-full blur-3xl bottom-0 right-0" />

        <div className="relative z-10 max-w-lg">

          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-11 h-11 rounded-xl bg-white
              text-pink-500 flex items-center justify-center
              text-xl font-bold shadow-lg">
              T
            </div>

            <Link to="/" className="text-white text-2xl font-bold">
              Time<span className="text-pink-400">Pass</span>
            </Link>
          </div>

          <h1 className="text-5xl font-bold text-white
            leading-tight mb-6">
            Be part of something amazing.
          </h1>

          <p className="text-white text-lg leading-relaxed">
            Create your account, connect with friends,
            share your moments, discover new people,
            and make every moment worth remembering.
          </p>

          {/* Community Card */}
          <div className="mt-12 p-6 rounded-2xl border
            border-white/10 bg-white/5 backdrop-blur-sm">

            <p className="text-slate-200 leading-relaxed">
              "Every new connection is the beginning of
              a beautiful story. Join our community today."
            </p>

            <div className="flex items-center gap-3 mt-5">
              <div className="w-10 h-10 rounded-full bg-white
                text-violet-500 flex items-center
                justify-center font-bold">
                TP
              </div>

              <div>
                <p className="text-white text-sm font-semibold">
                  TimePass Community
                </p>

                <p className="text-white text-xs">
                  Share. Connect. Explore.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex w-full lg:w-1/2 items-center
        justify-center px-6 py-10">

        <div className="w-full max-w-md">

          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r
              from-purple-600 to-pink-500 flex items-center
              justify-center text-white font-bold">
              T
            </div>

            <span className="text-2xl font-bold text-slate-900">
              Time<span className="text-pink-500">Pass</span>
            </span>
          </div>

          {/* Header */}
          <div className="mb-7">
            <h2 className="text-3xl font-bold text-slate-900
              tracking-tight">
              Create an account
            </h2>

            <p className="text-slate-500 mt-2">
              Join TimePass and start connecting with people.
            </p>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleForm} className="space-y-4">

            {/* Username */}
            <div>
              <label className="block text-sm font-semibold
                text-slate-700 mb-2">
                Username
              </label>

              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInput}
                placeholder="Enter your username"
                required
                className="w-full px-4 py-3.5 rounded-xl
                  border border-slate-200 bg-white
                  text-slate-900 text-sm outline-none
                  transition placeholder:text-slate-400
                  focus:border-blue-500 focus:ring-4
                  focus:ring-blue-500/10"
              />
            </div>

            {/* Age and Gender */}
            <div className="grid grid-cols-2 gap-4">

              <div>
                <label className="block text-sm font-semibold
                  text-slate-700 mb-2">
                  Age
                </label>

                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleInput}
                  placeholder="Your age"
                  min="1"
                  required
                  className="w-full px-4 py-3.5 rounded-xl
                    border border-slate-200 bg-white
                    text-slate-900 text-sm outline-none
                    transition placeholder:text-slate-400
                    focus:border-blue-500 focus:ring-4
                    focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold
                  text-slate-700 mb-2">
                  Gender
                </label>

                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInput}
                  required
                  className="w-full px-3 py-3.5 rounded-xl
                    border border-slate-200 bg-white
                    text-slate-600 text-sm outline-none
                    transition focus:border-blue-500
                    focus:ring-4 focus:ring-blue-500/10"
                >
                  <option value="" disabled>
                    Select gender
                  </option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer-not-to-say">
                    Prefer not to say
                  </option>
                </select>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold
                text-slate-700 mb-2">
                Email address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInput}
                placeholder="name@example.com"
                required
                className="w-full px-4 py-3.5 rounded-xl
                  border border-slate-200 bg-white
                  text-slate-900 text-sm outline-none
                  transition placeholder:text-slate-400
                  focus:border-blue-500 focus:ring-4
                  focus:ring-blue-500/10"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold
                text-slate-700 mb-2">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInput}
                placeholder="Create a strong password"
                required
                minLength={8}
                className="w-full px-4 py-3.5 rounded-xl
                  border border-slate-200 bg-white
                  text-slate-900 text-sm outline-none
                  transition placeholder:text-slate-400
                  focus:border-blue-500 focus:ring-4
                  focus:ring-blue-500/10"
              />

              <p className="text-xs text-slate-400 mt-2">
                Use at least 8 characters for better security.
              </p>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                required
                className="mt-1 w-4 h-4 accent-purple-600"
              />

              <p className="text-sm text-slate-500">
                I agree to the{" "}
                <a href="#" className="text-purple-600 font-semibold">
                  Terms & Conditions
                </a>{" "}
                and{" "}
                <a href="#" className="text-purple-600 font-semibold">
                  Privacy Policy
                </a>.
              </p>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r
                from-purple-600 to-pink-500 text-white
                py-3.5 rounded-xl font-semibold text-sm
                shadow-lg shadow-purple-600/20
                hover:shadow-purple-600/30
                active:scale-[0.99] transition-all"
            >
              Create your account
            </button>

          </form>

          {/* Footer */}
          <p className="text-center text-sm text-slate-500 mt-7">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-purple-600 font-semibold
                hover:text-pink-600"
            >
              Sign in
            </Link>
          </p>

          <p className="text-center text-xs text-slate-400 mt-10">
            © 2026 Time Pass. All rights reserved.
          </p>

        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Register;