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
        <h1 className="text-xl font-semibold">chow</h1>
      </div>
      <div className="flex flex-row items-center space-x-8">
        <div className="w-80">
          <Input
            type="text"
            size="small"
            icon={SearchNormal1}
            placeholder="Cerca..."
          />
        </div>
        <div className="flex flex-row items-center space-x-4">
          <span>{`${user.firstname} ${user.lastname}`}</span>
          <div className="flex flex-row items-center justify-center text-sm font-medium rounded-lg bg-neutral-100 w-9 h-9">{`${user.firstname.charAt(
            0
          )}${user.lastname.charAt(0)}`}</div>
        </div>
      </div>
    </div>
  );
}
