import { useState } from "react";
import { motion } from "framer-motion";

function App() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isLogin = mode === "login";

  return (
    <main className="app">

      <div className="background">
        ❄️ ❄️ ❄️
      </div>

      <header className="logo">
        ❄ FROST<span>AUTH</span>
      </header>

      <section className="content">

        <div className="intro">

          <p className="location">
            ANTARCTICA • 89°S
          </p>

          <h1>
            Welcome to the
            <br />
            <span>frozen world.</span>
          </h1>

          <p>
            Even in the coldest place on Earth,
            you're never alone.
          </p>

        </div>

        <motion.div
          className="auth-card"

          key={mode}

          initial={{
            opacity: 0,
            rotateY: -30,
            x: 80
          }}

          animate={{
            opacity: 1,
            rotateY: 0,
            x: 0
          }}

          transition={{
            duration: 0.7
          }}
        >

          <p className="small-title">
            WELCOME TO ANTARCTICA
          </p>

          <h2>
            {isLogin
              ? "Welcome back"
              : "Join the expedition"}
          </h2>

          <p className="description">
            {isLogin
              ? "Sign in and continue your journey."
              : "Create an account and explore the unknown."}
          </p>

          <form>

            {!isLogin && (
              <div className="field">
                <label>Full Name</label>

                <input
                  type="text"
                  placeholder="Your name"
                />
              </div>
            )}

            <div className="field">
              <label>Email</label>

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />
            </div>

            <div className="field">
              <label>Password</label>

              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
              />
            </div>

            {!isLogin && (
              <div className="field">
                <label>Confirm Password</label>

                <input
                  type="password"
                  placeholder="••••••••"
                />
              </div>
            )}

            <button className="submit">
              {isLogin
                ? "ENTER THE ICE"
                : "BEGIN EXPEDITION"}
            </button>

          </form>

          <div className="switch">

            <span>
              {isLogin
                ? "Don't have an account?"
                : "Already have an account?"}
            </span>

            <button
              type="button"
              onClick={() =>
                setMode(
                  isLogin
                    ? "register"
                    : "login"
                )
              }
            >
              {isLogin
                ? "Create account"
                : "Sign in"}
            </button>

          </div>

        </motion.div>

      </section>

    </main>
  );
}

export default App;