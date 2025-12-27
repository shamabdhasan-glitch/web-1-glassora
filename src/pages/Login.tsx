import { useRef, useEffect, useState } from "react";

function Login() {
  const emailRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    emailRef.current?.focus(); // ✅ useRef + useEffect
  }, []);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    if (email.trim() === "" || pass.trim() === "") {
      setMsg("❌ Please enter email and password");
      return;
    }

    setMsg("✅ Login successful (fake) 💜");
    setEmail("");
    setPass("");
  }

  return (
    <div className="login">
      <div className="loginbox">
        <h2 className="logintitle">Login</h2>
        <p className="loginsubtitle">Welcome back to Glassora 💜</p>

        {msg && <div className="loginmessage">{msg}</div>}

        <form className="loginform" onSubmit={handleLogin}>
          <input
            ref={emailRef}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="logininput"
          />

          <input
            type="password"
            placeholder="Password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            className="logininput"
          />

          <button type="submit" className="btn btn--primary loginbtn">
            Login
          </button>
        </form>

        <p className="login__hint">
          ✅ Demo account: admin@gmail.com / 123456
        </p>
      </div>
    </div>
  );
}

export default Login;