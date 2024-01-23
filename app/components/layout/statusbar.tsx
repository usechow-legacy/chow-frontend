import type { UserType } from "~/interfaces/common";
import Logo from "~/components/ui/logo";
import { Link, useNavigate } from "@remix-run/react";
import { HiOutlineBell } from "react-icons/hi2";

type Props = {
  user: UserType;
};

export default function Statusbar({ user }: Props) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-row items-center justify-between px-4 py-3 border-b border-gray-94">
      <div className="flex flex-row items-center space-x-4">
        <div className="cursor-pointer" onClick={() => navigate("/")}>
          <Logo />
        </div>
        <p>Projects</p>
      </div>
      <div className="flex flex-row items-center space-x-8">
        <div className="flex flex-row items-center space-x-4">
          <HiOutlineBell />
          <span>{`${user.firstname} ${user.lastname}`}</span>
          <Link to="/auth/logout">
            <div className="flex flex-row items-center justify-center text-sm font-medium rounded-lg bg-gray-94 w-9 h-9">
              {`${user.firstname.charAt(0)}${user.lastname.charAt(0)}`}
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
