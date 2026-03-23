import React, { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { db } from "../firebase";
import { doc, onSnapshot } from "firebase/firestore";

const ListContext = createContext();

export const ListProvider = ({ children }) => {
  const { user } = useAuth();
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const userRef = doc(db, "users", user.uid);

      const unsubscribe = onSnapshot(userRef, (docSnap) => {
        if (docSnap.exists()) {
          setList(docSnap.data().watchlist || []);
        }
        setLoading(false);
      });

      return () => unsubscribe();
    } else {
      setList([]);
      setLoading(false);
    }
  }, [user]);

  return (
    <ListContext.Provider value={{ list, loading }}>
      {children}
    </ListContext.Provider>
  );
};

export const useList = () => {
  const context = useContext(ListContext);

  if (!context) {
    throw new Error("useList must be used inside ListProvider");
  }

  return context;
};