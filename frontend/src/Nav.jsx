import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { PatientContext } from "./PatientContext";

function Nav() {
  const { pname } = useContext(PatientContext);
  const navigate = useNavigate();
  const displayName = pname || "User";
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <nav className="w-full bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between shadow-sm">
      <button
        onClick={() => navigate("/home")}
        className="text-xl font-bold text-blue-700 tracking-tight cursor-pointer"
      >
        Healthy
      </button>

      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate("/userdetails")}
          className="flex items-center gap-3 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition cursor-pointer"
        >
          <span className="text-sm font-medium text-slate-700">{displayName}</span>
          <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-sm">
            {initial}
          </div>
        </button>

        <button
          onClick={() => navigate("/")}
          className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-blue-700 hover:bg-slate-100 rounded-lg border border-slate-200 transition cursor-pointer"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Nav;
