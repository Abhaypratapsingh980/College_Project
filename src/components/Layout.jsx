import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, Menu, Search } from "lucide-react";
import Sidebar, { navByRole } from "../Sidebar";

export default function Layout({ user, logout, children }) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();
  const searchResults = (navByRole[user.role] || []).filter(([label, path]) => {
    const query = searchQuery.trim().toLowerCase();
    return (
      query && 
      (label.toLowerCase().includes(query) || path.toLowerCase().includes(query))
    );
  });

  const openSearchResult = (path) => {
    navigate(path);
    setSearchQuery("");
    setSearchOpen(false);
  };

  return (
    <div className="app-shell">
      <Sidebar
        user={user}
        logout={logout}
        open={open}
        onClose={() => setOpen(false)}
      />
      <main>
        <header>
          <button className="icon-btn menu-btn" onClick={() => setOpen(true)}>
            <Menu />
          </button>
          <div
            className="search"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setSearchOpen(false);
              }
            }}
          >
            <Search />
            <input
              aria-label="Search campus pages"
              aria-controls="campus-search-results"
              aria-expanded={searchOpen && searchQuery.trim() !== ""}
              aria-autocomplete="list"
              placeholder="Search campus..."
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && searchResults.length > 0) {
                  event.preventDefault();
                  openSearchResult(searchResults[0][1]);
                }
                if (event.key === "Escape") setSearchOpen(false);
              }}
            />
            {searchOpen && searchQuery.trim() && (
              <div
                className="search-results"
                id="campus-search-results"
                role="region"
                aria-label="Search results"
              >
                {searchResults.length > 0 ? (
                  searchResults.map(([label, path]) => (
                    <Link
                      key={path}
                      to={path}
                      onClick={() => {
                        setSearchQuery("");
                        setSearchOpen(false);
                      }}
                    >
                      {label}
                    </Link>
                  ))
                ) : (
                  <span className="search-empty">No pages found</span>
                )}
              </div>
            )}
          </div>
          <div className="header-actions">
            <button className="icon-btn">
              <Bell />
              <span className="dot" />
            </button>
            <div className="profile">
              <div className="avatar">{user.name[0]}</div>
              <div>
                <strong>{user.name}</strong>
                <span>{user.role}</span>
              </div>
              <ChevronDown />
            </div>
          </div>
        </header>
        <div className="content">{children}</div>
      </main>
    </div>
  );
}
