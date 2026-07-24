import { Bell, Moon } from "lucide-react";

export default function TopBar({ title = "Dashboard", subtitle = "Track your learning journey" }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="topbar">
      <div className="topbar-left">
        <h2>{greeting} 👋</h2>
        <p>{subtitle}</p>
      </div>
      <div className="topbar-right">
        <button className="icon-btn" title="Notifications">
          <Bell size={17} />
        </button>
        <button className="icon-btn" title="Dark Mode">
          <Moon size={17} />
        </button>
        <div className="avatar" title="Profile">U</div>
      </div>
    </div>
  );
}
