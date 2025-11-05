import LoginForm from "@/components/admin/login-form";

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md space-y-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-card">
        <div className="text-center space-y-2">
          <h1 className="font-display text-3xl font-semibold text-white">
            Admin Console
          </h1>
          <p className="text-sm text-slate-300">
            Sign in to manage content, media, and site configuration.
          </p>
        </div>
        <LoginForm />
        <p className="text-center text-xs text-slate-500">
          Use the demo credentials from the README to explore.
        </p>
      </div>
    </div>
  );
}
