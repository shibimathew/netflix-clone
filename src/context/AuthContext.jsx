import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, login, signup, logout } from "../firebase";
import { toast } from "react-toastify";

const AuthContext = createContext();

const getAuthErrorMessage = (code) => {
  switch (code) {
    case "auth/email-already-in-use":
      return "This email is already in use.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/weak-password":
      return "Password should be at least 6 characters.";
    case "auth/user-not-found":
      return "No account found with this email.";
    case "auth/wrong-password":
      return "Incorrect password.";
    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";
    default:
      return "Something went wrong. Please try again.";
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const loginUser = async (email, password) => {
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Welcome back!");
      return true;
    } catch (error) {
      const msg = getAuthErrorMessage(error.code);
      toast.error(msg);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const signupUser = async (name, email, password) => {
    setLoading(true);
    try {
      await signup(name, email, password);
      toast.success("Account created successfully!");
      return true;
    } catch (error) {
      const msg = getAuthErrorMessage(error.code);
      toast.error(msg);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logoutUser = async () => {
    setLoading(true);
    try {
      await logout();
      toast.info("Logged out successfully");
    } catch (error) {
      console.error(error);
      toast.error("Error logging out");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, loginUser, signupUser, logoutUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};