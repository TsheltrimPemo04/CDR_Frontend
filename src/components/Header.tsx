import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  const navItems = [
    { icon: "/overview.svg", label: "Overview", path: "/" },
    { icon: "/single.svg", label: "Single CDR", path: "/single" },
    { icon: "/multiple.svg", label: "Multiple CDRs", path: "/multiple" },
    { icon: "/reports.svg", label: "Reports", path: "/reports" },
    { icon: "/audit.svg", label: "Audit Logs", path: "/audit" },
    { icon: "/bot.svg", label: "Chat Bot", path: "/chatbot" },
  ];

  return (
    <div className="flex justify-between items-center bg-[#626AE7] text-white select-none">
      {/* Left title */}
      <div className="px-4 py-2 text-lg font-medium">
        Call Data Records Analyzer
      </div>

      {/* Right navigation */}
      <div className="flex">
        {navItems.map((item, index) => {
          const isActive =
            location.pathname === item.path ||
            (item.path !== "/" && location.pathname.startsWith(item.path));

          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center gap-1 px-4 py-3 border-l border-white/20 transition duration-150 ${
                index === navItems.length - 1 ? "border-r border-white/20" : ""
              } ${
                isActive
                  ? "bg-[#5058D6]" 
                  : "hover:bg-[#5058D6]" 
              } cursor-pointer`}
            >
              <img width={14} height={14} src={item.icon} alt={item.label} />
              <span className="text-sm">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
