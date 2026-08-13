import { motion } from "framer-motion";

function AuthPanel({
  mode,
  setMode,
  email,
  setEmail,
  password,
  setPassword
}) {

  const login = mode === "login";

  return (

    <motion.div
      className="auth-panel"

      initial={{
        opacity: 0,
        rotateY: -25,
        x: 100
      }}

      animate={{
        opacity: 1,
        rotateY: 0,
        x: 0
      }}

      transition={{
        duration: 0.8,
        ease: "easeOut"
      }}
    >

      <div className="auth-label">
        WELCOME TO ANTARCTICA
      </div>

      <motion.h1
        key={mode}
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
      >
        {login
          ? "Welcome back"
          : "Join the expedition"}
      </motion.h1>

      <p className="auth-description">
        {login
          ? "Sign in and continue your journey."
          : "Create an account and explore the unknown."
        }
      </p>

      <form>

        {!login && (

          <div className="field">

            <label>Full name</label>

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

        {!login && (

          <div className="field">

            <label>Confirm password</label>

            <input
              type="password"
              placeholder="••••••••"
            />

          </div>

        )}

        {login && (

          <div className="options">

            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <button type="button">
              Forgot password?
            </button>

          </div>

        )}

        <motion.button
          className="submit"
          whileHover={{
            scale: 1.02
          }}
          whileTap={{
            scale: 0.97
          }}
        >
          {login
            ? "ENTER THE ICE"
            : "BEGIN EXPEDITION"}
        </motion.button>

      </form>

      <div className="switch">

        <span>
          {login
            ? "Don't have an account?"
            : "Already have an account?"}
        </span>

        <button
          type="button"
          onClick={() =>
            setMode(
              login
                ? "register"
                : "login"
            )
          }
        >
          {login
            ? "Create account"
            : "Sign in"}
        </button>

      </div>

    </motion.div>
  );
}

export default AuthPanel;