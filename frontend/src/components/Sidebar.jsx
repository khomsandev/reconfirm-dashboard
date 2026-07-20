import React from "react";

export default function Sidebar() {
  const menus = [
    {
      id: 1,
      name: "Reconfirm-IT Dashboard",
    },
  ];

  return (
    <div className="w-64 bg-white border-r h-screen">
      {/* <div className="h-20 flex items-center justify-center border-b">
        <h1 className="text-2xl font-bold text-blue-600">LOGO</h1>
      </div> */}

      <div className="p-4">
        {menus.map((menu) => (
          <button
            key={menu.id}
            className="w-full text-left px-4 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            {menu.name}
          </button>
        ))}
      </div>
    </div>
  );
}
