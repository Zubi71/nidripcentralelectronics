"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loadUsers, saveSession, hashPw } from "../../lib/store";
export default function Login() {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [err, setErr] = useState(""); const router = useRouter();
  const submit = (e) => { e.preventDefault();
    const u = loadUsers().find((x) => x.email.toLowerCase() === email.toLowerCase() && x.pw === hashPw(password));
    if (!u) return setErr("No account found with that email and password on this device. New here? Register below.");
    saveSession({ name: u.name, email: u.email, phone: u.phone }); router.push("/account"); };
  return (<div className="wrap page"><h1>Log In</h1><p className="lead">Welcome back to NI Drip Central.</p>
    <form className="formCard" onSubmit={submit}>
      <div className="field"><label>Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
      <div className="field"><label>Password</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
      {err && <p className="err">{err}</p>}
      <button className="btn btnWide">Log In</button>
      <p className="muted">No account yet? <Link href="/register" style={{ color: "#15803d", fontWeight: 700 }}>Register</Link> · Forgot password? Call 028 9558 3057 and we'll help.</p>
    </form></div>);
}
