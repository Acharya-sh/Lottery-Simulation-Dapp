import { useState, useEffect } from "react";
import "./App.css";

import { Web3Provider, useWeb3 } from "./context/Web3Context";
import Sidebar from "./components/sidebar";
import Header from "./components/header";

import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import CreateLottery from "./pages/CreateLottery";
import History from "./pages/History";
import Transactions from "./pages/Transactions";
import ClaimPrize from "./pages/ClaimPrize";
import Profile from "./pages/Profile";
function AppContent() {
  const [enteredApp, setEnteredApp] = useState(() => {
    try {
      return sessionStorage.getItem("entered_app") === "true";
    } catch {
      return false;
    }
  });
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isConnected, error, clearError } = useWeb3();

  // Close the mobile drawer with the Escape key
  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setSidebarOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sidebarOpen]);

  // Wallet errors (MetaMask missing, request rejected, switch failed...) were
  // previously only shown on the Landing page, so buttons looked "dead".
  // Show them as a dismissible toast everywhere and auto-hide after 7s.
  useEffect(() => {
    if (!error) return undefined;
    const timer = setTimeout(clearError, 7000);
    return () => clearTimeout(timer);
  }, [error, clearError]);

  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleEnter = () => {
    try {
      sessionStorage.setItem("entered_app", "true");
    } catch {
      // ignore
    }
    setEnteredApp(true);
  };

  // If user has not explicitly entered and is not connected, show Landing
  if (!enteredApp && !isConnected) {
    return (
      <Landing
        onEnter={handleEnter}
      />
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case "create":
        return <CreateLottery onNavigate={navigate} />;

      case "profile":
        return <Profile />;

      case "claim":
        return <ClaimPrize />;

      case "history":
        return <History />;

      case "transactions":
        return <Transactions />;

      case "dashboard":
      default:
        return <Dashboard onNavigate={navigate} />;
    }
  };

  const getPageTitle = () => {
    switch (currentPage) {
      case "create":
        return "Create Lottery";

      case "claim":
        return "Claim Prize";

      case "history":
        return "Lottery History";

      case "transactions":
        return "Transactions";

      case "profile":
        return "Profile";

      case "dashboard":
      default:
        return "Dashboard";
    }
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <Sidebar
        currentPage={currentPage}
        onNavigate={navigate}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main area */}
      <main className="main-content">
        <Header
          pageTitle={getPageTitle()}
          onMenuClick={() => setSidebarOpen((previous) => !previous)}
          onNavigate={navigate}
        />

        <section className="page-content">
          {renderPage()}
        </section>
      </main>

      {error && (
        <div className="app-toast" role="alert">
          <span className="app-toast-icon">⚠️</span>
          <span className="app-toast-text">{error}</span>
          <button
            type="button"
            className="app-toast-close"
            onClick={clearError}
            aria-label="Dismiss message"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <Web3Provider>
      <AppContent />
    </Web3Provider>
  );
}

export default App;