
// import { Link , useLocation } from "react-router-dom";

// const Sidebar = () => {

//   const location = useLocation();
  
//   return (
//     <aside className="w-64 min-h-screen bg-neutral-900 text-white p-6">
//       <h2 className="text-2xl font-bold mb-6">MyDash</h2>

//       <nav className="flex flex-col gap-4">
// <Link to="/">
//  <p
//       className={
//         location.pathname === "/"
//           ? "text-blue-500 font-semibold"
//           : "text-gray-400 hover:text-blue-300"
//       }
//     >
//       Dashboard
//     </p>
//   </Link>
// <Link to="/profile">
//     <p
//       className={
//         location.pathname === "/profile"
//           ? "text-blue-500 font-semibold"
//           : "text-gray-400 hover:text-blue-300"
//       }
//     >
//       Profile
//     </p>
//   </Link>

//   <Link to="/Chart">
//     <p
//       className={
//         location.pathname === "/Chart"
//           ? "text-blue-500 font-semibold"
//           : "text-gray-400 hover:text-blue-300"
//       }
//     >
//       Charts
//     </p>
//   </Link>

//   <Link to="/table">
//     <p
//       className={
//         location.pathname === "/table"
//           ? "text-blue-500 font-semibold"
//           : "text-gray-400 hover:text-blue-300"
//       }
//     >
//       Table
//     </p>
//   </Link>

//   <Link to="/stats">
//     <p
//       className={
//         location.pathname === "/stats"
//           ? "text-blue-500 font-semibold"
//           : "text-gray-400 hover:text-blue-300"
//       }
//     >
//       Stats
//     </p>
//   </Link>




//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;



import { Link, useLocation } from "react-router-dom";
import { Home, User, BarChart2, Table, Activity } from "lucide-react";

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { to: "/", name: "Dashboard", icon: <Home size={20} /> },
    { to: "/profile", name: "Profile", icon: <User size={20} /> },
    { to: "/chart", name: "Charts", icon: <BarChart2 size={20} /> },
    { to: "/table", name: "Table", icon: <Table size={20} /> },
    { to: "/stats", name: "Stats", icon: <Activity size={20} /> },
  ];

  return (
    <aside className="w-64 min-h-screen bg-neutral-900 text-white p-6">
      <h2 className="text-2xl font-bold mb-6">MyDash</h2>

      <nav className="flex flex-col gap-4">
        {links.map((link) => (
          <Link key={link.to} to={link.to}>
            <div
              className={
                "flex items-center gap-3 p-2 rounded-md cursor-pointer " +
                (location.pathname === link.to
                  ? "bg-blue-700 text-white"
                  : "text-gray-400 hover:text-blue-300 hover:bg-neutral-800")
              }
            >
              {link.icon}
              <span className="font-medium">{link.name}</span>
            </div>
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
