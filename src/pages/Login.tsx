import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { loginUser } from "../features/auth/api";
import { useAuthStore } from "../features/auth/authStore";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Icon } from "../components/layout/Icons";
import { useToast } from "../hooks/useToast";

export function Login() {
  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const setSession = useAuthStore((s) => s.setSession);
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const from =
    (location.state as { from?: { pathname?: string } } | null)?.from
      ?.pathname || "/dashboard";

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginUser({ username, password, expiresInMins: 30 });
      setSession(data, data.accessToken, data.refreshToken);
      toast.show({
        title: "Welcome back",
        message: `Signed in as ${data.firstName} ${data.lastName}.`,
        type: "success",
      });
      navigate(from, { replace: true });
    } catch (err) {
      setError("Invalid credentials. Try the demo account shown below.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen lg:grid-cols-[1.05fr_.95fr]">
      <section className="relative hidden overflow-hidden bg-slate-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-40 left-20 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-white text-slate-950">
              <Icon name="spark" />
            </div>
            <span className="font-black">SprintDesk</span>
          </div>
          <div className="mt-24 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">
              Sprint command center
            </p>
            <h1 className="mt-5 text-6xl font-black leading-[1.02] tracking-[-0.04em]">
              Plan clearly.
              <br />
              Ship confidently.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-white/55">
              A focused workspace for sprint planning, delivery tracking,
              analytics, and team updates.
            </p>
          </div>
        </div>
        <div className="relative grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-2xl font-black">30</p>
            <p className="mt-1 text-xs text-white/40">Sprint tasks</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-2xl font-black">4</p>
            <p className="mt-1 text-xs text-white/40">Workflow stages</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-2xl font-black">24/7</p>
            <p className="mt-1 text-xs text-white/40">Visibility</p>
          </div>
        </div>
      </section>
      <section className="flex items-center justify-center bg-[#f7f8fb] p-6 dark:bg-slate-950 sm:p-10">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
                <Icon name="spark" />
              </div>
              <span className="font-black">SprintDesk</span>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              Welcome back
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight">
              Sign in to your workspace
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Use the provided DummyJSON demo account to enter SprintDesk.
            </p>
            <form onSubmit={submit} className="mt-7 space-y-5">
              <Input
                label="Username / email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
              />
              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600 dark:bg-rose-950/30"
                >
                  {error}
                </p>
              )}
              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={loading}
              >
                {loading ? "Signing in…" : "Sign in"}
                {!loading && <span>→</span>}
              </Button>
            </form>
            <div className="mt-6 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Demo credentials
              </p>
              <div className="mt-2 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="text-slate-400">Username</p>
                  <p className="font-bold">emilys</p>
                </div>
                <div>
                  <p className="text-slate-400">Password</p>
                  <p className="font-bold">emilyspass</p>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-5 text-center text-[11px] text-slate-400">
            SprintDesk frontend engineering assignment
          </p>
        </div>
      </section>
    </main>
  );
}
