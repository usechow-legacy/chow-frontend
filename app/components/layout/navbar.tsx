import { SearchNormal1 } from "iconsax-react";
import type { User } from "~/interfaces/common";
import { Input } from "../ui/input";

type Props = {
  user: User;
};

export default function Navbar({ user }: Props) {
  return (
    <div className="flex flex-row items-center justify-between px-4 py-3 border-b">
      <div className="flex flex-row items-center space-x-2">
        <div className="bg-blue-500 rounded-lg w-9 h-9" />
        <h1 className="text-xl font-semibold">Chow</h1>
      </div>
      <div className="flex flex-row items-center space-x-4">
        <div className="w-80">
          <Input
            type="text"
            size="small"
            icon={SearchNormal1}
            placeholder="Cerca..."
          />
        </div>
        <div className="flex flex-row items-center space-x-2">
          <span>{`${user.firstname} ${user.lastname}`}</span>
          <div className="bg-black rounded-lg w-9 h-9" />
        </div>
      </div>
    </div>
  );
}
