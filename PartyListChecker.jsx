import { useState } from "react";

// ─── EDIT YOUR GUEST LIST HERE ───────────────────────────────────────────────
const GUEST_LIST = [
  "Alice Johnson",
  "Bob Martinez",
  "Charlie Singh",
  "Diana Lee",
];
// ─────────────────────────────────────────────────────────────────────────────

// ─── SWAP THESE WITH YOUR OWN IMAGE URLS / PATHS ─────────────────────────────
const IMAGES = {
  welcome:  "https://placehold.co/1200x900/1a1a2e/ffffff?text=Bouncer+Welcome",
  checking: "https://placehold.co/1200x900/16213e/ffffff?text=Bouncer+Stopping",
  approved: "https://placehold.co/1200x900/0a2e1a/ffffff?text=Bouncer+Opening+Door",
  denied:   "https://placehold.co/1200x900/2e0a0a/ffffff?text=Bouncer+Blocking",
};
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [nameInput, setNameInput] = useState("");
  const [matchedName, setMatchedName] = useState("");
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [contactSent, setContactSent] = useState(false);

  const checkName = () => {
    const trimmed = nameInput.trim();
    const match = GUEST_LIST.find(
      (g) => g.toLowerCase() === trimmed.toLowerCase()
    );
    setMatchedName(trimmed);
    setScreen(match ? "approved" : "denied");
  };

  const reset = () => {
    setScreen("welcome");
    setNameInput("");
    setMatchedName("");
    setContact({ name: "", email: "", message: "" });
    setContactSent(false);
  };

  const submitContact = () => {
    if (contact.name && contact.email) setContactSent(true);
  };

  const bgImage = {
    welcome: IMAGES.welcome,
    check: IMAGES.checking,
    approved: IMAGES.approved,
    denied: IMAGES.denied,
  }[screen];

  const page = {
    minHeight: "100vh",
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 24px",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    textAlign: "center",
    position: "relative",
  };

  const overlay = {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.2) 100%)",
    zIndex: 0,
  };

  const content = {
    position: "relative",
    zIndex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "100%",
  };

  const heroTitle = {
    color: "#fff",
    fontSize: "clamp(40px, 9vw, 72px)",
    fontWeight: "800",
    margin: "0 0 14px",
    letterSpacing: "-1px",
    lineHeight: 1.1,
    textShadow: "0 2px 20px rgba(0,0,0,0.5)",
  };

  const heroSub = {
    color: "rgba(255,255,255,0.7)",
    fontSize: "17px",
    margin: "0 0 40px",
    lineHeight: 1.6,
    textShadow: "0 1px 8px rgba(0,0,0,0.6)",
  };

  const mainBtn = (bg) => ({
    padding: "15px 44px",
    borderRadius: "50px",
    border: "none",
    background: bg,
    color: "#fff",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    letterSpacing: "0.5px",
    display: "inline-block",
    boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
  });

  const label = {
    color: "rgba(255,255,255,0.6)",
    fontSize: "12px",
    marginBottom: "16px",
    textTransform: "uppercase",
    letterSpacing: "3px",
    textShadow: "0 1px 6px rgba(0,0,0,0.6)",
  };

  const nameBox = {
    width: "100%",
    maxWidth: "360px",
    padding: "15px 22px",
    borderRadius: "50px",
    border: "1px solid rgba(255,255,255,0.3)",
    background: "rgba(0,0,0,0.35)",
    color: "#fff",
    fontSize: "16px",
    textAlign: "center",
    outline: "none",
    marginBottom: "16px",
    display: "block",
    boxSizing: "border-box",
    backdropFilter: "blur(8px)",
  };

  const badge = (ok) => ({
    display: "inline-block",
    padding: "5px 18px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
    marginBottom: "16px",
    background: ok ? "rgba(34,197,94,0.2)" : "rgba(239,68,68,0.2)",
    color: ok ? "#4ade80" : "#f87171",
    border: `1px solid ${ok ? "rgba(74,222,128,0.4)" : "rgba(248,113,113,0.4)"}`,
    backdropFilter: "blur(8px)",
  });

  const formInput = {
    display: "block",
    width: "100%",
    maxWidth: "360px",
    boxSizing: "border-box",
    padding: "13px 20px",
    borderRadius: "50px",
    border: "1px solid rgba(255,255,255,0.25)",
    background: "rgba(0,0,0,0.35)",
    color: "#fff",
    fontSize: "14px",
    marginBottom: "10px",
    outline: "none",
    textAlign: "center",
    backdropFilter: "blur(8px)",
  };

  const formTextarea = {
    display: "block",
    width: "100%",
    maxWidth: "360px",
    boxSizing: "border-box",
    padding: "13px 20px",
    borderRadius: "16px",
    border: "1px solid rgba(255,255,255,0.25)",
    background: "rgba(0,0,0,0.35)",
    color: "#fff",
    fontSize: "14px",
    marginBottom: "10px",
    outline: "none",
    resize: "vertical",
    minHeight: "72px",
    textAlign: "center",
    backdropFilter: "blur(8px)",
  };

  const ghostBtn = {
    background: "transparent",
    border: "none",
    color: "rgba(255,255,255,0.45)",
    fontSize: "13px",
    cursor: "pointer",
    marginTop: "20px",
    display: "block",
    textShadow: "0 1px 6px rgba(0,0,0,0.6)",
  };

  return (
    <div style={page}>
      <div style={overlay} />

      <div style={content}>

        {/* WELCOME */}
        {screen === "welcome" && (
          <>
            <h1 style={heroTitle}>Welcome to<br />the Party 🎉</h1>
            <p style={heroSub}>An exclusive night you won't forget.<br />Step up and see if you're on the list.</p>
            <button style={mainBtn("#7c3aed")} onClick={() => setScreen("check")}>
              Enter the Party →
            </button>
          </>
        )}

        {/* NAME CHECK */}
        {screen === "check" && (
          <>
            <p style={label}>Hold it right there 🛑</p>
            <h1 style={{ ...heroTitle, fontSize: "clamp(32px, 7vw, 56px)" }}>What's your name?</h1>
            <p style={{ ...heroSub, marginBottom: "28px" }}>The bouncer needs to check the list.</p>
            <input
              style={nameBox}
              type="text"
              placeholder="Enter your full name..."
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && nameInput.trim() && checkName()}
              autoFocus
            />
            <button
              style={mainBtn(nameInput.trim() ? "#7c3aed" : "rgba(124,58,237,0.45)")}
              onClick={checkName}
              disabled={!nameInput.trim()}
            >
              Check the List
            </button>
            <button style={ghostBtn} onClick={reset}>← Back</button>
          </>
        )}

        {/* APPROVED */}
        {screen === "approved" && (
          <>
            <div style={badge(true)}>✓ You're on the list</div>
            <h1 style={heroTitle}>Welcome in! 🥂</h1>
            <p style={heroSub}>
              We've been expecting you,{" "}
              <span style={{ color: "#fff", fontWeight: 700 }}>{matchedName}</span>.
              <br />Head right in and enjoy the night.
            </p>
            <button style={mainBtn("#16a34a")} onClick={reset}>🎊 Start Over</button>
          </>
        )}

        {/* DENIED */}
        {screen === "denied" && (
          <>
            <div style={badge(false)}>✗ Not on the list</div>
            <h1 style={{ ...heroTitle, fontSize: "clamp(32px, 7vw, 56px)" }}>Not tonight.</h1>
            <p style={{ ...heroSub, marginBottom: "24px" }}>
              We couldn't find{" "}
              <span style={{ color: "#fff", fontWeight: 700 }}>{matchedName}</span>{" "}
              on our list.<br />Think there's been a mistake? Let us know below.
            </p>

            {contactSent ? (
              <p style={{ color: "#4ade80", fontSize: "15px", textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}>
                ✓ Request sent! We'll look into it and get back to you.
              </p>
            ) : (
              <>
                <input
                  style={formInput}
                  type="text"
                  placeholder="Your full name"
                  value={contact.name}
                  onChange={(e) => setContact({ ...contact, name: e.target.value })}
                />
                <input
                  style={formInput}
                  type="email"
                  placeholder="Your email address"
                  value={contact.email}
                  onChange={(e) => setContact({ ...contact, email: e.target.value })}
                />
                <textarea
                  style={formTextarea}
                  placeholder="Any additional info (optional)..."
                  value={contact.message}
                  onChange={(e) => setContact({ ...contact, message: e.target.value })}
                />
                <button
                  style={mainBtn(contact.name && contact.email ? "#dc2626" : "rgba(220,38,38,0.45)")}
                  onClick={submitContact}
                  disabled={!contact.name || !contact.email}
                >
                  Submit Request
                </button>
              </>
            )}

            <button style={ghostBtn} onClick={reset}>← Try a different name</button>
          </>
        )}

      </div>
    </div>
  );
}
