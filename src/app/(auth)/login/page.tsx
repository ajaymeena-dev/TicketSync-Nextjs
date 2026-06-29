"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/");
  };

  return (
    <main className="w-full min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Blurred Ambient Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 z-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop')",
        }}
      ></div>
      <div className="absolute inset-0 bg-surface/30 backdrop-blur-3xl z-0"></div>

      {/* Login Container */}
      <div className="w-full max-w-md px-margin-mobile md:px-0 relative z-10">
        {/* Glassmorphic Card */}
        <div className="bg-surface-container-lowest/80 backdrop-blur-xl rounded-xl border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.04)] p-8 flex flex-col gap-stack-lg relative overflow-hidden">
          {/* Subtle interior border highlight */}
          <div className="absolute inset-0 border border-outline-variant/10 rounded-xl pointer-events-none"></div>

          {/* Header */}
          <div className="text-center flex flex-col items-center gap-stack-sm relative z-10">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-2 shadow-sm">
              <span className="material-symbols-outlined text-on-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                confirmation_number
              </span>
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Welcome Back
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Sign in to manage your tickets.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="flex flex-col gap-stack-md relative z-10">
            {/* Email Input */}
            <div className="flex flex-col gap-unit">
              <label className="font-label-sm text-label-sm text-on-surface" htmlFor="email">
                Email Address
              </label>
              <div className="relative">
                <span
                  className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                >
                  mail
                </span>
                <input
                  className="w-full bg-[#F1F5F9] border-none rounded-full py-4 pl-12 pr-4 font-body-md text-body-md text-on-surface placeholder:text-outline focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-all"
                  id="email"
                  name="email"
                  placeholder="name@example.com"
                  required
                  type="email"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="flex flex-col gap-unit">
              <div className="flex justify-between items-center">
                <label className="font-label-sm text-label-sm text-on-surface" htmlFor="password">
                  Password
                </label>
                <a className="font-label-sm text-label-sm text-primary hover:opacity-80 transition-opacity" href="#">
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <span
                  className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                >
                  lock
                </span>
                <input
                  className="w-full bg-[#F1F5F9] border-none rounded-full py-4 pl-12 pr-12 font-body-md text-body-md text-on-surface placeholder:text-outline focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-all"
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  required
                  type={showPassword ? "text" : "password"}
                />
                <button
                  aria-label="Toggle password visibility"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>
                    {showPassword ? "visibility" : "visibility_off"}
                  </span>
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              className="w-full bg-primary text-on-primary rounded-full py-4 font-label-md text-label-md mt-4 hover:scale-[0.98] transition-transform shadow-sm"
              type="submit"
            >
              Continue
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 relative z-10">
            <div className="flex-1 h-px bg-outline-variant/30"></div>
            <span className="font-label-sm text-label-sm text-outline">or continue with</span>
            <div className="flex-1 h-px bg-outline-variant/30"></div>
          </div>

          {/* Social Logins */}
          <div className="flex flex-col gap-3 relative z-10">
            <button
              className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-full py-3 px-4 flex items-center justify-center gap-3 hover:bg-surface-container-low transition-colors group shadow-[0_2px_8px_0_rgba(0,0,0,0.02)]"
              type="button"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M22.56 12.25C22.56 11.47 22.49 10.72 22.37 10H12V14.26H17.92C17.66 15.63 16.88 16.8 15.71 17.58V20.34H19.28C21.36 18.42 22.56 15.6 22.56 12.25Z"
                  fill="#4285F4"
                ></path>
                <path
                  d="M12 23C14.97 23 17.46 22.02 19.28 20.34L15.71 17.58C14.73 18.24 13.48 18.64 12 18.64C9.14 18.64 6.71 16.71 5.84 14.12H2.15V16.98C3.96 20.58 7.68 23 12 23Z"
                  fill="#34A853"
                ></path>
                <path
                  d="M5.84 14.12C5.62 13.46 5.49 12.75 5.49 12C5.49 11.25 5.62 10.54 5.84 9.88V7.02H2.15C1.4 8.52 1 10.22 1 12C1 13.78 1.4 15.48 2.15 16.98L5.84 14.12Z"
                  fill="#FBBC05"
                ></path>
                <path
                  d="M12 5.36C13.61 5.36 15.06 5.92 16.2 7.01L19.36 3.85C17.46 2.08 14.97 1 12 1C7.68 1 3.96 3.42 2.15 7.02L5.84 9.88C6.71 7.29 9.14 5.36 12 5.36Z"
                  fill="#EA4335"
                ></path>
              </svg>
              <span className="font-label-md text-label-md text-on-surface group-hover:opacity-80">Google</span>
            </button>
            <button
              className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-full py-3 px-4 flex items-center justify-center gap-3 hover:bg-surface-container-low transition-colors group shadow-[0_2px_8px_0_rgba(0,0,0,0.02)]"
              type="button"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M17.05 20.28C15.7 22.25 14.28 24.22 12.16 24.25C10.04 24.28 9.36 22.96 7.03 22.96C4.7 22.96 3.96 24.22 1.9 24.28C-0.21 24.34 -1.38 21.99 -2.73 20.02C-5.55 15.91 -8.09 9.07 -5.2 4.31C-3.76 1.94 -1.41 0.38 1.14 0.34C3.18 0.31 5.1 1.76 6.36 1.76C7.61 1.76 9.94 0.05 12.35 0.1C15.35 0.16 17.5 1.57 18.91 3.7C13.06 7.15 14.36 14.59 19.98 16.71C19.16 18.06 18.17 19.26 17.05 20.28Z"
                  fill="#000000"
                ></path>
                <path
                  d="M12.03 -5.72C11.83 -8.31 14.07 -10.98 16.76 -11.23C17.08 -8.45 14.49 -5.91 12.03 -5.72Z"
                  fill="#000000"
                ></path>
              </svg>
              <span className="font-label-md text-label-md text-on-surface group-hover:opacity-80">Apple</span>
            </button>
          </div>

          {/* Footer Link */}
          <div className="text-center mt-2 relative z-10">
            <span className="font-body-md text-body-md text-on-surface-variant">Don't have an account? </span>
            <Link className="font-label-md text-label-md text-primary hover:underline" href="#">
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
