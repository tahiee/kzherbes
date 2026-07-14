"use client";
import { SectionTitle } from "@/components";
import { isValidEmailAddressFormat } from "@/lib/utils";
import { signIn, useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const demoAccounts = [
  {
    label: "Admin demo",
    email: "admin@kzherbs.com",
    password: "admin12345",
    role: "Dashboard access",
  },
  {
    label: "Customer demo",
    email: "customer@kzherbs.com",
    password: "customer12345",
    role: "Store customer",
  },
];

const LoginPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [email, setEmail] = useState("admin@kzherbs.com");
  const [password, setPassword] = useState("admin12345");
  const { data: session, status: sessionStatus } = useSession();

  useEffect(() => {
    // Check if session expired
    const expired = searchParams.get('expired');
    if (expired === 'true') {
      setError("Your session has expired. Please log in again.");
      toast.error("Your session has expired. Please log in again.");
    }
    
    // if user has already logged in redirect to home page
    if (sessionStatus === "authenticated") {
      router.replace("/");
    }
  }, [sessionStatus, router, searchParams]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!isValidEmailAddressFormat(email)) {
      setError("Email is invalid");
      toast.error("Email is invalid");
      return;
    }

    if (!password || password.length < 8) {
      setError("Password is invalid");
      toast.error("Password is invalid");
      return;
    }

    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (res?.error) {
      setError("Invalid email or password");
      toast.error("Invalid email or password");
      if (res?.url) router.replace("/");
    } else {
      setError("");
      toast.success("Successful login");
    }
  };

  if (sessionStatus === "loading") {
    return <h1>Loading...</h1>;
  }
  return (
    <div className="bg-herb-50">
      <SectionTitle title="Login" path="Home | Login" />
      <div className="flex min-h-full flex-1 flex-col justify-center bg-herb-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-black leading-9 tracking-tight text-herb-900">
            Welcome back to KZ Herbs
          </h2>
          <p className="mt-2 text-center text-sm text-herb-900/65">
            Use a demo account for now. Real customer auth can be connected later.
          </p>
        </div>

        <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-[480px]">
          <div className="rounded-3xl border border-herb-100 bg-white px-6 py-8 shadow-2xl shadow-herb-900/10 sm:px-10">
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {demoAccounts.map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => {
                    setEmail(account.email);
                    setPassword(account.password);
                    setError("");
                  }}
                  className="rounded-2xl border border-herb-100 bg-herb-50 p-4 text-left transition hover:-translate-y-1 hover:border-brass hover:bg-white hover:shadow-lg"
                >
                  <span className="block text-sm font-black text-herb-900">
                    {account.label}
                  </span>
                  <span className="mt-1 block text-xs text-herb-900/60">
                    {account.role}
                  </span>
                  <span className="mt-3 block text-xs font-semibold text-brass">
                    Click to fill
                  </span>
                </button>
              ))}
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-bold leading-6 text-herb-900"
                >
                  Email address
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@kzherbs.com"
                    className="block w-full rounded-full border-0 bg-herb-50 px-5 py-3 text-herb-900 shadow-sm ring-1 ring-inset ring-herb-100 placeholder:text-herb-900/40 focus:ring-2 focus:ring-inset focus:ring-herb-700 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-bold leading-6 text-herb-900"
                >
                  Password
                </label>
                <div className="mt-2">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="admin12345"
                    className="block w-full rounded-full border-0 bg-herb-50 px-5 py-3 text-herb-900 shadow-sm ring-1 ring-inset ring-herb-100 placeholder:text-herb-900/40 focus:ring-2 focus:ring-inset focus:ring-herb-700 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between max-sm:flex-col max-sm:items-start max-sm:gap-3">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 rounded border-herb-100 text-herb-700 focus:ring-herb-700"
                  />
                  <label
                    htmlFor="remember-me"
                    className="ml-3 block text-sm leading-6 text-herb-900"
                  >
                    Remember me
                  </label>
                </div>

                <div className="text-sm leading-6">
                  <a
                    href="#"
                    className="font-semibold text-herb-700 hover:text-brass"
                  >
                    Forgot password?
                  </a>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="shine-sweep w-full rounded-full bg-herb-700 px-6 py-3 text-sm font-black uppercase tracking-[0.16em] text-white transition hover:-translate-y-0.5 hover:bg-brass hover:text-herb-900"
                >
                  Sign in demo
                </button>
              </div>
            </form>

            <div>
              <div className="relative mt-10">
                <div
                  className="absolute inset-0 flex items-center"
                  aria-hidden="true"
                >
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-sm font-medium leading-6">
                  <span className="bg-white px-6 text-herb-900/60">
                    Demo credentials
                  </span>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-herb-50 p-4 text-sm leading-6 text-herb-900/75">
                <p>
                  <strong>Admin:</strong> admin@kzherbs.com / admin12345
                </p>
                <p>
                  <strong>Customer:</strong> customer@kzherbs.com / customer12345
                </p>
              </div>
              <p className="text-red-600 text-center text-[16px] my-4">
                {error && error}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
