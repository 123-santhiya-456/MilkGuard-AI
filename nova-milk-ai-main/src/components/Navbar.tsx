import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Activity, BarChart3, FlaskConical, Home, Users } from "lucide-react";

const navItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/analyze", label: "Analyze", icon: FlaskConical },
  { path: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { path: "/vendors", label: "Vendors", icon: Users },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-glass-border"
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Activity className="w-6 h-6 text-primary" />
          <span className="font-display text-lg font-bold text-gradient">MilkGuard AI</span>
        </Link>

        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="navbar-active"
                    className="absolute inset-0 rounded-lg bg-primary/10 border border-primary/20"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
          <Link
            to="/login"
            className="ml-4 px-4 py-2 rounded-lg text-sm font-semibold gradient-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Login
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
