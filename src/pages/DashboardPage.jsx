import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";

// A small stat card component (defined here since it's only used in this file)
function StatCard({ label, value }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 text-center shadow-sm">
      <p className="text-2xl font-bold text-indigo-600">{value ?? "—"}</p>
      <p className="text-sm text-slate-500 mt-1">{label}</p>
    </div>
  );
}

export default function DashboardPage() {
  // Get the logged-in user from global state
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();              // clear global state
    navigate("/login");    // go back to login page
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">

      {/* Top navbar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
        <span className="font-bold text-indigo-600 text-lg">MyDashboard</span>
        <div className="w-32">
          <Button variant="secondary" onClick={handleLogout}>
            Log Out
          </Button>
        </div>
      </nav>

      {/* Main content */}
      <main className="max-w-3xl mx-auto px-4 py-10">

        {/* Welcome banner */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex items-center gap-5 mb-8">
          <img
            src={user.avatar_url}
            alt="avatar"
            className="w-20 h-20 rounded-full border-4 border-indigo-100"
          />
          <div>
            <p className="text-slate-500 text-sm">Welcome back 👋</p>
            {/* Display the user's name (from GitHub API) */}
            <h1 className="text-2xl font-bold text-slate-800">
              {user.name || user.login}
            </h1>
            <p className="text-slate-400 text-sm mt-0.5">@{user.login}</p>
            {user.bio && (
              <p className="text-slate-600 text-sm mt-1">{user.bio}</p>
            )}
          </div>
        </div>

        {/* Stats grid */}
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
          GitHub Stats
        </h2>
        <div className="grid grid-cols-3 gap-4 mb-8">
          <StatCard label="Public Repos"  value={user.public_repos} />
          <StatCard label="Followers"     value={user.followers} />
          <StatCard label="Following"     value={user.following} />
        </div>

        {/* Extra info */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="font-semibold text-slate-700 mb-4">Profile Details</h2>
          <div className="flex flex-col gap-3 text-sm text-slate-600">
            {user.company  && <p>🏢 <span className="font-medium">Company:</span> {user.company}</p>}
            {user.location && <p>📍 <span className="font-medium">Location:</span> {user.location}</p>}
            {user.blog     && (
              <p>🔗 <span className="font-medium">Website:</span>{" "}
                <a href={user.blog} target="_blank" rel="noreferrer" className="text-indigo-500 hover:underline">
                  {user.blog}
                </a>
              </p>
            )}
            <p>📅 <span className="font-medium">Joined:</span> {new Date(user.created_at).toLocaleDateString()}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
