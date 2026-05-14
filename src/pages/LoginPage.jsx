import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import InputField from "../components/InputField";
import Button from "../components/Button";

export default function LoginPage() {
  // Local state for the form
  const [username, setUsername] = useState("");
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  // Get login function from our global AuthContext
  const { login } = useAuth();
  const navigate  = useNavigate();

  async function handleLogin() {
    // Basic validation
    if (!username.trim()) {
      setError("Please enter a GitHub username");
      return;
    }

    setError("");
    setLoading(true);

    try {
      // Fetch user from the free GitHub Users API (no key needed!)
      const response = await fetch(`https://api.github.com/users/${username.trim()}`);

      if (!response.ok) {
        // GitHub returns 404 if user doesn't exist
        setError("GitHub user not found. Try a real username like 'torvalds' or 'gaearon'.");
        return;
      }

      const userData = await response.json();

      // Save user to global state
      login(userData);

      // Go to dashboard
      navigate("/dashboard");

    } catch (err) {
      setError("Network error. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-slate-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            {/* GitHub icon (simple SVG) */}
            <svg viewBox="0 0 24 24" className="w-8 h-8 fill-indigo-600">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Welcome back</h1>
          <p className="text-slate-500 text-sm mt-1">Enter your GitHub username to continue</p>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-4">
          <InputField
            label="GitHub Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. torvalds"
            error={error}
          />

          <Button loading={loading} onClick={handleLogin}>
            Sign In
          </Button>
        </div>

        {/* Footer link */}
        <p className="text-center text-sm text-slate-500 mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-indigo-600 font-medium hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
