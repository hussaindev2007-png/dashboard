import { useState } from "react";
import Sidebar from "./SideBar";
import ThemeToggle from "./Themetoggle";

const TableWithSidebar = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar sidebarOpen={true} setSidebarOpen={() => {}} />

      {/* Main Content */}
      <div
        className={
          "flex-1 p-6 transition-all flex flex-col items-center " +
          (darkMode ? "bg-neutral-800 text-white" : "bg-gray-100 text-black")
        }
      >
        {/* Theme Toggle */}
        <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* Table Card */}
        <div
          className={`p-6 rounded-xl shadow-md mt-6 w-full max-w-4xl transition-colors ${
            darkMode ? "bg-neutral-700 text-white" : "bg-white text-black"
          }`}
        >
          <h3 className="text-xl font-bold mb-4">Recent Activity</h3>

          <table className="w-full border-collapse">
            <thead>
              <tr className={darkMode ? "bg-neutral-600 text-white text-sm" : "bg-neutral-200 text-sm"}>
                <th className="p-3 text-left">User</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Date</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b">
                <td className="p-3">Aman</td>
                <td className={darkMode ? "p-3 text-green-400" : "p-3 text-green-600"}>Active</td>
                <td className="p-3">Today</td>
              </tr>

              <tr>
                <td className="p-3">Rohit</td>
                <td className={darkMode ? "p-3 text-yellow-400" : "p-3 text-yellow-600"}>Pending</td>
                <td className="p-3">Yesterday</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TableWithSidebar;
