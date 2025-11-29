// import { useState } from "react";
// import Sidebar from "./SideBar";
// import ThemeToggle from "./Themetoggle";

// const ChartWithSidebar = () => {
//   const [darkMode, setDarkMode] = useState(false);

//   const cardClass =
//     "p-6 rounded-xl shadow-lg h-64 flex items-center justify-center transition-colors duration-300";

//   return (
//     <div className="flex min-h-screen">
//       {/* Sidebar */}
//       <Sidebar sidebarOpen={true} setSidebarOpen={() => {}} />

//       {/* Main Content */}
//       <div
//         className={
//           "flex-1 p-6 transition-all flex flex-col items-center " +
//           (darkMode ? "bg-neutral-800 text-white" : "bg-gray-100 text-black")
//         }
//       >
//         {/* Theme Toggle */}
//         <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

//         {/* Chart Section */}
//         <div className="w-full max-w-6xl mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
//           {/* Main Chart */}
//           <div
//             className={`${cardClass} ${
//               darkMode ? "bg-neutral-700 text-white" : "bg-white text-black"
//             }`}
//           >
//             <h2 className="text-xl font-bold">Main Chart</h2>
//           </div>

//           {/* Side Stats */}
//           <div
//             className={`${cardClass} ${
//               darkMode ? "bg-neutral-700 text-white" : "bg-white text-black"
//             }`}
//           >
//             <h2 className="text-xl font-bold">Side Stats</h2>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChartWithSidebar;



import { useState } from "react";
import Sidebar from "./SideBar";
import ThemeToggle from "./Themetoggle";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// Sample data for Main Chart
const mainChartData = [
  { month: "Jan", users: 400, orders: 240 },
  { month: "Feb", users: 300, orders: 139 },
  { month: "Mar", users: 200, orders: 980 },
  { month: "Apr", users: 278, orders: 390 },
  { month: "May", users: 189, orders: 480 },
  { month: "Jun", users: 239, orders: 380 },
  { month: "Jul", users: 349, orders: 430 },
];

// Sample data for Side Stats Pie Chart
const sideStatsData = [
  { name: "Followers", value: 400 },
  { name: "Following", value: 300 },
  { name: "Likes", value: 300 },
];
const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

const Chart = () => {
  const [darkMode, setDarkMode] = useState(false);

  const cardClass =
    "p-6 rounded-xl shadow-lg transition-colors duration-300";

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

        {/* Charts Section */}
        <div className="w-full max-w-6xl mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Main Chart */}
          <div
            className={`${cardClass} h-64 ${
              darkMode ? "bg-neutral-700 text-white" : "bg-white text-black"
            }`}
          >
            <h2 className="text-xl font-bold mb-2 text-center">Main Chart</h2>
            <ResponsiveContainer width="100%" height={150}>
              <LineChart data={mainChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#8884d8"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="orders"
                  stroke="#82ca9d"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Side Stats */}
          <div
            className={`${cardClass} h-64 flex flex-col items-center justify-center ${
              darkMode ? "bg-neutral-700 text-white" : "bg-white text-black"
            }`}
          >
            <h2 className="text-xl font-bold mb-2 text-center">Side Stats</h2>
            <ResponsiveContainer width="80%" height={150}>
              <PieChart>
                <Pie
                  data={sideStatsData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={50}
                  fill="#8884d8"
                  label
                >
                  {sideStatsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chart;
