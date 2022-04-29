import { ChevronDown, Search } from "react-feather";

export default function Navbar() {
  return (
    <div className="flex flex-row justify-between items-center bg-white p-4 px-7 border-b border-gray-100">
      <div className="flex flex-row items-center space-x-2">
        <div className="w-8 h-8 bg-yellow-300 rounded-lg" />
        <h1 className="text-lg font-medium">chow</h1>
      </div>
      <div className="flex flex-row space-x-4">
        <div className="flex flex-row items-center">
          <div className="flex flex-row items-center space-x-2 w-80 bg-gray-100 h-10 rounded-sm px-4">
            <input
              type="search"
              name="search"
              id="search"
              placeholder="Cerca..."
              className="bg-transparent outline-none placeholder:text-gray-700"
            />
          </div>
          <div className="flex items-center justify-center bg-black h-10 w-10 cursor-pointer">
            <Search size={18} className="text-white" />
          </div>
        </div>
        <div className="flex flex-row items-center space-x-4">
          <div className="w-10 h-10 bg-gray-100 rounded-lg" />
          <div>
            <h4 className="font-medium">Devon Lane</h4>
            <h5 className="text-xs text-gray-500">Admin</h5>
          </div>
          <div>
            <ChevronDown size={20} />
          </div>
        </div>
      </div>
    </div>
  );
}
