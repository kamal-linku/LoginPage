import { useState } from "react";
import { motion } from "framer-motion";

import AntarcticScene from "./components/AntarcticScene";
import AuthPanel from "./components/AuthPanel";

import "./App.css";

function App() {
const [mode, setMode] = useState("login");
const [username, setUsername] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

  const isLogin = mode === "login";

  return (
    <main className="app">

      {/* 3D Antarctic world */}
      <AntarcticScene
        email={email}
        password={password}
      />

      {/* Dark cinematic overlay */}
      <div className="scene-overlay" />

      {/* Logo */}
      <motion.header
        className="logo"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <span className="logo-symbol">❄</span>
        FROST<span>AUTH</span>
      </motion.header>

      {/* Main content */}
      <section className="content">

        <motion.div
          className="intro"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <div className="location">
            <span className="location-dot" />
            ANTARCTICA • 89°S
          </div>

          <h1>
            Welcome to the
            <br />

            <span>
              frozen world.
            </span>
          </h1>

          <p>
            Somewhere beyond the ice,
            where the wind whispers through
            endless white mountains.
          </p>

          <div className="temperature">
            <span>−34°C</span>
            <small>ANTARCTIC NIGHT</small>
          </div>

        </motion.div>

        {/* Authentication panel */}
        <AuthPanel
  mode={mode}
  setMode={setMode}
  username={username}
  setUsername={setUsername}
  email={email}
  setEmail={setEmail}
  password={password}
  setPassword={setPassword}
/>

      </section>

      <div className="bottom-info">
        <span>●</span>
        LIVE ANTARCTIC ENVIRONMENT
      </div>

    </main>
  );
}

export default App;