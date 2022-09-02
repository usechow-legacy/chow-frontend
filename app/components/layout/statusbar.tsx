import type { User } from "~/interfaces/common";
import Logo from "~/components/ui/logo";
import { IoNotifications } from "react-icons/io5";

type Props = {
  user: User;
};

export default function Statusbar({ user }: Props) {
  return (
    <div className="flex flex-row items-center justify-between px-4 py-3 border-b border-gray-94">
      <div className="flex flex-row items-center space-x-4">
        <Logo />
        <p>Projects</p>
      </div>
      <div className="flex flex-row items-center space-x-8">
        <div className="flex flex-row items-center space-x-4">
          <IoNotifications />
          <span>{`${user.firstname} ${user.lastname}`}</span>
          <div className="flex flex-row items-center justify-center text-sm font-medium rounded-lg bg-gray-94 w-9 h-9">
            {`${user.firstname.charAt(0)}${user.lastname.charAt(0)}`}
          </div>
        </div>
      </div>
    </div>
  );
}
