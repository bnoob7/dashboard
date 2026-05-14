import { createContext, useContext, useState } from "react";

// 1. Create the context (a "global storage box")
const AuthContext = createContext(null);

// 2. Provider wraps your whole app and shares the state
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null = not logged in

  // Called after successful GitHub API lookup
  function login(userData) {
    setUser(userData);
  }

  // Clear the user on logout
  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. Custom hook — any component can call useAuth() to access user/login/logout
export function useAuth() {
  return useContext(AuthContext);
}
