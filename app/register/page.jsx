"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loadUsers, saveUsers, saveSession, hashPw } from "../../lib/store";
export default function Register() {
  const [f, setF] = useState({ name: "", email: "", phone: "", password: "" }); const [err, setErr] = useState(""); const router = useRouter();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => { e.preventDefault();
    if (f.name.trim().length < 2) return setErr("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr("Please enter a valid email.");
    if (f.password.length < 6) return setErr("Password must be at least 6 characters.");
    const users = loadUsers();
    if (users.some((u) => u.email.toLowerCase() === f.email.toLowerCase())) return setErr("An account with this email already exists — please log in.");
    const user = { name: f.name, email: f.email, phone: f.phone, pw: hashPw(f.password), joined: new Date().toISOString() };
    saveUsers([...users, user]); saveSession({ name: user.name, email: user.email, phone: user.phone });
    router.push("/account"); };
  return (<div className="wrap page"><h1>Create Account</h1><p className="lead">Faster checkout and your orders in one place.</p>
    <form className="formCard" onSubmit={submit}>
      <div className="field"><label>Full name *</label><input value={f.name} onChange={set("name")} /></div>
      <div className="field"><label>Email *</label><input type="email" value={f.email} onChange={set("email")} /></div>
      <div className="field"><label>Phone</label><input value={f.phone} onChange={set("phone")} placeholder="07xxx xxxxxx" /></div>
      <div className="field"><label>Password *</label><input type="password" value={f.password} onChange={set("password")} /></div>
      {err && <p className="err">{err}</p>}
      <button className="btn btnWide">Register</button>
      <p className="muted">Already have an account? <Link href="/login" style={{ color: "#15803d", fontWeight: 700 }}>Log in</Link></p>
    </form></div>);
}
