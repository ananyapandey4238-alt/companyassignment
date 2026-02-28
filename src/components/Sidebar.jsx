import {
  FiHome,
  FiGrid,
  FiBarChart2,
  FiShare2,
  FiChevronLeft,
  FiGlobe,
  FiMoon,
} from "react-icons/fi";

export default function Sidebar() {
  return (
    <div className="w-[260px] bg-black border-r border-gray-800 px-4 py-5 flex flex-col justify-between text-white">
      
      {/* TOP */}
      <div>
        {/* Logo + Name */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-semibold text-sm">
            N
          </div>

          <span className="font-semibold text-lg">Name</span>

          <FiChevronLeft className="ml-auto text-gray-400 text-lg" />
        </div>

        {/* Navigation */}
        <ul className="space-y-1 text-sm text-gray-400">
          <li className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-800 cursor-pointer">
            <FiHome className="text-base" />
            Home
          </li>

          <li className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-800 cursor-pointer">
            <FiGrid />
            Section 1
          </li>

          <li className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-800 cursor-pointer">
            <FiBarChart2 />
            Section 2
          </li>

          {/* Active */}
          <li className="flex items-center gap-3 px-3 py-2 rounded bg-gray-800 text-white cursor-pointer">
            <FiShare2 />
            Section 8
          </li>
        </ul>
      </div>

      {/* BOTTOM */}
      <div className="space-y-4">
        {/* Price */}
        <div className="flex items-center gap-2 text-sm">
          <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-xs">
            N
          </div>
          <span>$0.90</span>
          <button className="ml-auto bg-blue-600 px-3 py-1 rounded text-xs font-medium">
            Buy $XYZ
          </button>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 text-gray-400 text-lg">
          <FiGlobe />
          <FiMoon />
        </div>
      </div>
    </div>
  );
}