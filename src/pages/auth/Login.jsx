import { useEffect, useState, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { PANEL_TEXT, PASSWORD_RULES } from "./authConfig";
import { Field } from "./Field";
import { PasswordField } from "./PasswordField";
import { PasswordChecklist } from "./PasswordChecklist";
import BackButton from "./BackButton";
import { PanelImage } from "./PanelImage";
import { SvgDefs } from "./SvgDefs";
import { loginSucess, signupSucess } from "../../features/user/authSlice";
import { loginUser, registerUser } from "../../controllers/authController";

/* ─── Scoped CSS matching the calibrated Signal design ─────── */
const injectAuthStyles = () => {
  if (document.getElementById("bloom-signal-auth-css")) return;
  const st = document.createElement("style");
  st.id = "bloom-signal-auth-css";
  st.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..500&family=Instrument+Sans:wght@400;500;600;700&display=swap');

    .bs-stage {
      --page: #fefefe;
      --ink: #0a0a0a;
      --h1-color: #2c3343;
      --sub-grey: #797979;
      --badge-bg: rgba(47, 42, 39, 0.88);
      --input-fill: #fafafa;
      --input-border: #acacae;
      --pw-fill: #f9f9f9;
      --btn1: #283139;
      --btn2: #293340;
      --divider: #b1b1b2;
      --card-shadow: 1px 10px 24px rgba(10,14,20,0.14), 0 1px 3px rgba(10,14,20,0.05);
      font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
      text-rendering: geometricPrecision;
      background: var(--page);
    }

    .bs-display {
      font-family: 'Newsreader', serif;
      letter-spacing: -0.028em;
      line-height: 1;
    }

    /* Subtle Ken Burns push-in for the bouquet panel */
    @keyframes bs-ken-burns {
      0%   { transform: scale(1); }
      100% { transform: scale(1.06); }
    }
    .bs-photo-zoom {
      animation: bs-ken-burns 14s ease-out infinite alternate;
    }

    /* One-time entrance keyframes */
    @keyframes bs-rise-card {
      from { opacity: 0; transform: translateY(14px) scale(0.988); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes bs-rise-clip {
      from { opacity: 0; transform: translateY(18px); clip-path: inset(100% 0 0 0); }
      to   { opacity: 1; transform: translateY(0); clip-path: inset(0 0 0 0); }
    }
    @keyframes bs-rise-soft {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    .bs-in-card { opacity: 0; animation: bs-rise-card 0.82s cubic-bezier(.16,1,.3,1) 0.04s forwards; }
    .bs-in-badge { opacity: 0; animation: bs-rise-soft 0.52s cubic-bezier(.22,1,.36,1) 0.14s forwards; }
    .bs-in-hl1 { opacity: 0; animation: bs-rise-clip 0.76s cubic-bezier(.16,1,.3,1) 0.24s forwards; }
    .bs-in-hl2 { opacity: 0; animation: bs-rise-clip 0.76s cubic-bezier(.16,1,.3,1) 0.34s forwards; }
    .bs-in-1 { opacity: 0; animation: bs-rise-soft 0.56s cubic-bezier(.16,1,.3,1) 0.44s forwards; }
    .bs-in-2 { opacity: 0; animation: bs-rise-soft 0.52s cubic-bezier(.22,1,.36,1) 0.54s forwards; }
    .bs-in-3 { opacity: 0; animation: bs-rise-soft 0.52s cubic-bezier(.22,1,.36,1) 0.64s forwards; }
    .bs-in-4 { opacity: 0; animation: bs-rise-soft 0.52s cubic-bezier(.16,1,.3,1) 0.74s forwards; }

    /* Pill primary CTA */
    .bs-btn-primary {
      background: linear-gradient(180deg, var(--btn1) 0%, var(--btn2) 100%);
      box-shadow: 0 8px 20px rgba(18,26,34,0.16), 0 2px 5px rgba(18,26,34,0.10);
      transition: transform .18s cubic-bezier(.2,.7,.3,1), box-shadow .18s ease, filter .18s ease;
    }
    .bs-btn-primary:hover:not(:disabled) { filter: brightness(1.12); }
    .bs-btn-primary:active:not(:disabled) { transform: translateY(1px); }

    @media (prefers-reduced-motion: reduce) {
      .bs-photo-zoom,
      .bs-in-card, .bs-in-badge, .bs-in-hl1, .bs-in-hl2,
      .bs-in-1, .bs-in-2, .bs-in-3, .bs-in-4 {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
        clip-path: none !important;
      }
    }
  `;
  document.head.appendChild(st);
};

export default function Login() {
  const [mode, setMode] = useState("login"); // "login" or "signup"
  const [signupPassword, setSignupPassword] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [name, setName] = useState("");
  const [loginEmail, setLoginEmail] = useState(""); //abinashrout.mail@gmail.com
  const [loginPassword, setLoginPassword] = useState(""); // Abinash@1231
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [err, setError] = useState("");
  const mountedRef = useRef(false);

  const isLogin = mode === "login";
  const results = PASSWORD_RULES.map((rule) => rule.test(signupPassword));
  const allRulesPassed = results.every(Boolean);

  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    injectAuthStyles();
    mountedRef.current = true;
  }, []);

  async function handleLogin(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    setSuccessMessage("");
    try {
      const user = await loginUser({
        email: loginEmail.trim(),
        password: loginPassword,
      });
      dispatch(loginSucess(user));

      navigate(location.state?.from?.pathname || "/shop", {
        replace: true,
        state: { celebration: "Welcome to Bloom!" },
      });
      event.currentTarget.reset();
      setLoginPassword("");
    } catch (error) {
      setError(error.message || "Invalid email or password.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const onbck = () => {
    navigate("/");
  };

  async function handleSignup(event) {
    event.preventDefault();
    setError("");
    setSuccessMessage("");

    if (!allRulesPassed) return;

    if (!name.trim() || !signupEmail.trim()) {
      setError("Please enter your name and email.");
      return;
    }

    setIsSubmitting(true);

    try {
      const { user, needsEmailConfirmation } = await registerUser({
        email: signupEmail.trim(),
        password: signupPassword,
        options: {
          data: {
            full_name: name.trim(),
          },
          emailRedirectTo: `${window.location.origin}/`,
        },
      });

      if (user) {
        dispatch(signupSucess(user));

        navigate(location.state?.from?.pathname || "/shop", {
          replace: true,
          state: { celebration: "Welcome to Bloom!" },
        });
      } else if (needsEmailConfirmation) {
        setSuccessMessage(
          "Account created! Please check your email to confirm your account.",
        );
        setMode("login");
        setLoginEmail(signupEmail.trim());
        setSignupPassword("");
        setName("");
        setSignupEmail("");
      }
    } catch (error) {
      setError(error.message || "Unable to create your account.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const heroTitle =
    PANEL_TEXT?.[mode]?.title ||
    (isLogin ? "Find Blooms\nto Keep" : "Start Your\nCollection");

  const [hlLine1, hlLine2] = heroTitle.includes("\n")
    ? heroTitle.split("\n")
    : [heroTitle, isLogin ? "Instantly." : "Today."];

  return (
    <div className="bs-stage relative flex min-h-[100svh] w-full flex-col overflow-x-hidden lg:fixed lg:inset-0 lg:flex-row lg:overflow-hidden">
      <SvgDefs />

      {/* Back Button floating cleanly */}
      <div className="fixed left-4 top-4 z-40">
        <BackButton onClick={onbck} />
      </div>

      {/* ── LEFT / TOP: Full-bleed Bouquet Stage (57.1% on desktop) ── */}
      <section className="relative h-[clamp(244px,34svh,310px)] w-full shrink-0 overflow-hidden bg-[#1e1b18] lg:h-full lg:w-[57.1038%]">
        <div className="bs-photo-zoom absolute inset-0 h-full w-full">
          <PanelImage isLogin={isLogin} />
        </div>

        {/* Scrim for crisp white headline contrast */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,12,15,0.08) 12%, rgba(10,12,15,0.22) 52%, rgba(10,12,15,0.78) 100%)",
          }}
        />

        {/* Hero Copy anchored bottom-left */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-6 pb-10 sm:px-9 lg:px-10 lg:pb-12">
          {/* Eyebrow Pill Badge */}
          <div className="bs-in-badge mb-4 inline-flex h-[32px] items-center gap-2 rounded-full bg-[rgba(47,42,39,0.88)] px-4 text-[12px] text-white shadow-[0_6px_18px_rgba(0,0,0,0.18)] backdrop-blur-md lg:h-[37px] lg:text-[13.5px]">
            <svg
              viewBox="0 0 582 557"
              className="h-[15px] w-[15px] shrink-0 fill-white"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M449.0 0.0 435.0 0.0 415.0 10.0 200.0 249.0 187.0 276.0 189.0 299.0 212.0 326.0 232.0 332.0 289.0 334.0 289.0 516.0 301.0 543.0 324.0 556.0 346.0 556.0 374.0 536.0 573.0 311.0 582.0 288.0 579.0 264.0 559.0 240.0 539.0 233.0 478.0 230.0 478.0 32.0 470.0 13.0ZM442.0 38.0 446.0 250.0 466.0 267.0 540.0 270.0 547.0 285.0 341.0 520.0 332.0 522.0 324.0 514.0 321.0 314.0 307.0 300.0 295.0 297.0 233.0 297.0 224.0 291.0 221.0 282.0ZM1.0 67.0 4.0 81.0 17.0 90.0 216.0 90.0 223.0 87.0 232.0 74.0 228.0 57.0 215.0 49.0 18.0 49.0 5.0 57.0ZM0.0 285.0 4.0 300.0 17.0 308.0 105.0 308.0 118.0 299.0 121.0 291.0 119.0 278.0 111.0 270.0 103.0 267.0 17.0 267.0 4.0 275.0ZM1.0 495.0 4.0 511.0 10.0 517.0 23.0 520.0 179.0 520.0 191.0 516.0 200.0 500.0 196.0 488.0 182.0 479.0 18.0 479.0 9.0 483.0Z"
              />
            </svg>
            <span className="whitespace-nowrap">
              {PANEL_TEXT?.[mode]?.eyebrow || "Handpicked floral studio"}
            </span>
          </div>

          {/* Two-line Display Headline */}
          <h2 className="bs-display flex flex-col gap-1 text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.32)]">
            <span className="bs-in-hl1 text-[clamp(30px,8vw,64px)] font-medium">
              {hlLine1}
            </span>
            <span className="bs-in-hl2 text-[clamp(30px,8vw,64px)] font-medium italic">
              {hlLine2}
            </span>
          </h2>
        </div>
      </section>

      {/* ── RIGHT / BOTTOM: Frosted Auth Card (42.9% on desktop) ── */}
      <section className="relative z-20 flex flex-1 items-center justify-center bg-[#fefefe] lg:w-[42.8962%] lg:p-3.5">
        <div
          className="bs-in-card -mt-7 flex w-full flex-col justify-center rounded-t-[28px] bg-[#fefefe] px-6 pb-8 pt-9
            shadow-[0_-10px_28px_rgba(20,28,36,0.10)]
            sm:px-10
            lg:mt-0 lg:h-full lg:rounded-[26px] lg:border lg:border-black/[0.04] lg:bg-[rgba(254,254,254,0.92)] lg:px-12 lg:py-10
            lg:shadow-[1px_10px_24px_rgba(10,14,20,0.14),0_1px_3px_rgba(10,14,20,0.05)] lg:backdrop-blur-[28px] lg:overflow-y-auto"
        >
          <div className="mx-auto w-full max-w-[440px]">
            {/* Heading */}
            <h1 className="bs-display bs-in-1 text-center text-[34px] font-medium text-[#2c3343] sm:text-[42px]">
              {isLogin ? "Welcome Back!" : "Create Account"}
            </h1>

            <p className="bs-in-2 mt-2.5 text-center text-[15px] text-[#797979] sm:text-[17px]">
              {isLogin ? (
                <>
                  <b className="font-semibold text-[#2c3343]">Log in</b> to
                  continue browsing your blooms.
                </>
              ) : (
                <>
                  <b className="font-semibold text-[#2c3343]">Join us</b> and
                  start collecting your favorites.
                </>
              )}
            </p>

            {/* ── LOGIN FORM ── */}
            {isLogin ? (
              <form onSubmit={handleLogin} className="bs-in-3 mt-8 space-y-4">
                <Field
                  label="Email"
                  type="email"
                  placeholder="Eg. johndoe@gmail.com"
                  onChange={(e) => setLoginEmail(e.target.value)}
                  value={loginEmail}
                />

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#2c3343]">
                    Password
                  </label>
                  <PasswordField
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Password"
                  />
                  <Link
                    to="/forgot-password"
                    className="mt-2 block text-right text-xs font-medium text-[#797979] transition-colors hover:text-[#2c3343]"
                  >
                    Forgot password?
                  </Link>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bs-btn-primary mt-2 flex h-[56px] w-full items-center justify-center gap-2.5 rounded-full text-[16px] font-medium tracking-[0.02em] text-white disabled:opacity-60"
                >
                  <span>{isSubmitting ? "Signing in..." : "Login"}</span>
                  {!isSubmitting && (
                    <svg
                      viewBox="0 0 22 22"
                      className="h-[14px] w-[14px]"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 11h15.4M11 3.3l7.7 7.7-7.7 7.7"
                        stroke="#fff"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </svg>
                  )}
                </button>
              </form>
            ) : (
              /* ── SIGNUP FORM ── */
              <form
                onSubmit={handleSignup}
                className="bs-in-3 mt-6 space-y-3.5"
              >
                <Field
                  label="Full name"
                  type="text"
                  placeholder="Enter your name"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                />
                <Field
                  label="Email"
                  type="email"
                  placeholder="Eg. johndoe@gmail.com"
                  onChange={(e) => setSignupEmail(e.target.value)}
                  value={signupEmail}
                />
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#2c3343]">
                    Password
                  </label>
                  <PasswordField
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    placeholder="Create a password"
                  />
                  <PasswordChecklist results={results} />
                </div>

                <button
                  type="submit"
                  disabled={!allRulesPassed || isSubmitting}
                  className="bs-btn-primary mt-2 flex h-[56px] w-full items-center justify-center gap-2.5 rounded-full text-[16px] font-medium tracking-[0.02em] text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>
                    {isSubmitting ? "Creating account..." : "Sign up"}
                  </span>
                  {!isSubmitting && (
                    <svg
                      viewBox="0 0 22 22"
                      className="h-[14px] w-[14px]"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 11h15.4M11 3.3l7.7 7.7-7.7 7.7"
                        stroke="#fff"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </svg>
                  )}
                </button>
              </form>
            )}

            {/* Status / Error Feedback */}
            {err && err.trim() && (
              <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-center text-xs font-medium text-red-600">
                {err}
              </p>
            )}
            {successMessage && successMessage.trim() && (
              <p className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 text-center text-xs font-medium text-emerald-700">
                {successMessage}
              </p>
            )}

            {/* OR Divider */}
            <div className="bs-in-4 my-6 flex items-center justify-center gap-4">
              <i className="h-[1.5px] flex-1 bg-[#b1b1b2]/60" />
              <b className="text-[11px] font-bold tracking-[0.08em] text-[#5a5a5b]">
                OR
              </b>
              <i className="h-[1.5px] flex-1 bg-[#b1b1b2]/60" />
            </div>

            {/* Footer Mode Switch */}
            <p className="bs-in-4 text-center text-[15px] text-[#0a0a0a]">
              {isLogin ? (
                <>
                  Don&#8217;t have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                      setSuccessMessage("");
                      setMode("signup");
                    }}
                    className="font-bold text-black underline decoration-2 underline-offset-[3px] hover:opacity-75"
                  >
                    Start Free
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                      setSuccessMessage("");
                      setMode("login");
                    }}
                    className="font-bold text-black underline decoration-2 underline-offset-[3px] hover:opacity-75"
                  >
                    Log in
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
