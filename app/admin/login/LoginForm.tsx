"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export default function LoginForm({
  configured,
  name,
  logo,
}: {
  configured: boolean;
  name: string;
  logo: string;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        setErrorMessage(`Sign-in failed: ${error.message}`);
        return;
      }

      if (data.user?.app_metadata?.role !== "admin") {
        await supabase.auth.signOut();
        setErrorMessage("This account does not have administrator access.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not sign in.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="admin-login">
      <section aria-labelledby="admin-login-title" className="admin-login-card">
        <Logo logo={logo} name={name} tone="dark" />
        <h1 id="admin-login-title">Admin panel</h1>
        <p>Sign in to manage your website content and enquiries.</p>
        {!configured ? (
          <p className="admin-alert" role="alert">
            Supabase is not configured for this deployment. Follow SUPABASE_SETUP.md, add your project URL and anon
            key as environment variables, then redeploy.
          </p>
        ) : (
          <form className="admin-login-form" onSubmit={handleSubmit}>
            <label>
              <span>Email address</span>
              <input
                autoComplete="username"
                onChange={(event) => setEmail(event.target.value)}
                required
                type="email"
                value={email}
              />
            </label>
            <label>
              <span>Password</span>
              <input
                autoComplete="current-password"
                onChange={(event) => setPassword(event.target.value)}
                required
                type="password"
                value={password}
              />
            </label>
            {errorMessage ? (
              <p className="admin-alert" role="alert">
                {errorMessage}
              </p>
            ) : null}
            <button className="admin-btn admin-btn-primary admin-btn-block" disabled={isSubmitting} type="submit">
              {isSubmitting ? "Signing in…" : "Sign in"}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
