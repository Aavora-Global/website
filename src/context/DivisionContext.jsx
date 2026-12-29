import { createContext, useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const DIVISION_STORAGE_KEY = "aavora_active_division";
const ENTRY_CHOSEN_KEY = "aavora_entry_chosen";

const DivisionContext = createContext(null);

export function inferDivisionFromPath(pathname) {
  if (pathname === "/essentials" || pathname.startsWith("/essentials/")) {
    return "essentials";
  }
  return "luxury";
}

export function DivisionProvider({ children }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [division, setDivisionState] = useState(() => {
    if (pathname === "/essentials" || pathname.startsWith("/essentials/")) {
      return "essentials";
    }
    try {
      const saved = window.localStorage.getItem(DIVISION_STORAGE_KEY);
      if (saved === "luxury" || saved === "essentials") return saved;
    } catch {
      // Ignore storage access restrictions
    }
    return "luxury";
  });

  const [showEntryGate, setShowEntryGate] = useState(() => {
    if (pathname !== "/") return false;
    try {
      return window.sessionStorage.getItem(ENTRY_CHOSEN_KEY) !== "1";
    } catch {
      return true;
    }
  });

  // Sync division smoothly when user navigates directly to explicit division routes
  useEffect(() => {
    if (pathname === "/essentials" || pathname.startsWith("/essentials/")) {
      setDivisionState("essentials");
      setShowEntryGate(false);
      try {
        window.localStorage.setItem(DIVISION_STORAGE_KEY, "essentials");
        window.sessionStorage.setItem(ENTRY_CHOSEN_KEY, "1");
      } catch {
        // ignore
      }
    } else if (
      pathname.startsWith("/luxury") ||
      pathname.startsWith("/collections") ||
      pathname.startsWith("/catalogue") ||
      pathname === "/saudi-tables" ||
      pathname === "/for-designers" ||
      pathname === "/designers" ||
      pathname === "/custom-sourcing" ||
      pathname === "/project-sourcing"
    ) {
      setDivisionState("luxury");
      try {
        window.localStorage.setItem(DIVISION_STORAGE_KEY, "luxury");
      } catch {
        // ignore
      }
    }
  }, [pathname]);

  function selectDivision(nextDivision, { navigateToHome = true } = {}) {
    const clean = nextDivision === "essentials" ? "essentials" : "luxury";
    setDivisionState(clean);
    setShowEntryGate(false);
    try {
      window.localStorage.setItem(DIVISION_STORAGE_KEY, clean);
      window.sessionStorage.setItem(ENTRY_CHOSEN_KEY, "1");
    } catch {
      // ignore
    }
    if (navigateToHome) {
      navigate(clean === "essentials" ? "/essentials" : "/");
    }
  }

  function reopenEntrySelector() {
    setShowEntryGate(true);
    if (pathname !== "/") {
      navigate("/");
    }
  }

  return (
    <DivisionContext.Provider
      value={{
        division,
        showEntryGate,
        setShowEntryGate,
        selectDivision,
        reopenEntrySelector,
      }}
    >
      {children}
    </DivisionContext.Provider>
  );
}

export function useDivision() {
  const ctx = useContext(DivisionContext);
  if (!ctx) {
    throw new Error("useDivision must be used within a DivisionProvider");
  }
  return ctx;
}
