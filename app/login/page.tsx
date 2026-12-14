import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <section className="bg-[#F7F9FC] px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-[#071342]/5 md:grid-cols-[1fr_0.9fr]">
        <div className="relative hidden min-h-[520px] flex-col justify-between overflow-hidden bg-[#071342] p-10 text-white md:flex lg:p-14">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[48px] border-white/5"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full border-[52px] border-[#38D400]/15"
          />
          <div className="relative">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#7FE34B]">
              Techmobiads
            </p>
            <h1 className="mt-8 max-w-sm text-4xl font-extrabold leading-tight">
              Welcome back to your admin workspace.
            </h1>
          </div>
          <p className="relative max-w-sm text-sm leading-6 text-blue-100/75">
            Sign in with your administrator account to continue securely.
          </p>
        </div>

        <div className="flex items-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="mx-auto w-full max-w-md">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#38A900]">
              Admin access
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#071342]">
              Sign in
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Enter the email and password for your admin account.
            </p>
            <div className="mt-8">
              <LoginForm />
            </div>
            <p className="mt-6 text-xs leading-5 text-slate-500">
              Admin accounts are created through the protected registration API.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
