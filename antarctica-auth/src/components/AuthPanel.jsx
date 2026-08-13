import { motion } from "framer-motion";

function AuthPanel({
  mode,
  setMode,
  username,
  setUsername,
  email,
  setEmail,
  password,
  setPassword,
}) {
  const isLogin = mode === "login";

  function handleSubmit(e) {
    e.preventDefault();

    alert(
      isLogin
        ? "Login button clicked!"
        : "Registration button clicked!"
    );
  }

  return (
    <motion.div
      className="auth-card"
      key={mode}
      initial={{
        opacity: 0,
        rotateY: -70,
        x: 100,
        scale: 0.9,
      }}
      animate={{
        opacity: 1,
        rotateY: 0,
        x: 0,
        scale: 1,
      }}
      transition={{
        duration: 0.75,
        ease: "easeOut",
      }}
    >
      <div className="card-glow" />

      <div className="card-content">

        <div className="card-top">
          <span className="mini-label">
            FROSTAUTH
          </span>

          <span className="secure">
            🔒 SECURE
          </span>
        </div>

        <h2>
          {isLogin ? "Welcome back" : "Join the expedition"}
        </h2>

        <p className="description">
          {isLogin
            ? "Sign in and continue your journey through the ice."
            : "Create your account and begin your Antarctic adventure."}
        </p>

        <form onSubmit={handleSubmit}>

          {/* USERNAME */}
          <div className="field">
            <label>USERNAME</label>

            <div className="input-wrapper">
              <span className="input-icon">👤</span>

              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) =>
                  setUsername(e.target.value)
                }
                autoComplete="username"
              />
            </div>
          </div>

          {/* EMAIL */}
          <div className="field">
            <label>EMAIL ADDRESS</label>

            <div className="input-wrapper">
              <span className="input-icon">✉</span>

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                autoComplete="email"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="field">
            <label>PASSWORD</label>

            <div className="input-wrapper">
              <span className="input-icon">🔐</span>

              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                autoComplete={
                  isLogin
                    ? "current-password"
                    : "new-password"
                }
              />
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          {!isLogin && (
            <motion.div
              className="field"
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
            >
              <label>CONFIRM PASSWORD</label>

              <div className="input-wrapper">
                <span className="input-icon">🔐</span>

                <input
                  type="password"
                  placeholder="••••••••"
                  autoComplete="new-password"
                />
              </div>
            </motion.div>
          )}

          {isLogin && (
            <div className="forgot">

              <label className="remember">
                <input type="checkbox" />
                Remember me
              </label>

              <button type="button">
                Forgot password?
              </button>

            </div>
          )}

          <motion.button
            type="submit"
            className="submit"
            whileHover={{
              scale: 1.02,
            }}
            whileTap={{
              scale: 0.97,
            }}
          >
            <span>
              {isLogin
                ? "ENTER THE ICE"
                : "BEGIN EXPEDITION"}
            </span>

            <span className="arrow">
              →
            </span>
          </motion.button>

        </form>

        <div className="divider">
          <span />
          <small>OR</small>
          <span />
        </div>

        <div className="switch">
          <span>
            {isLogin
              ? "New explorer?"
              : "Already an explorer?"}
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

      </div>
    </motion.div>
  );
}

export default AuthPanel;