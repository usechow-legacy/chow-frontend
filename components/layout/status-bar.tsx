import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Admin } from "@/lib/entities/admin.entity";

type Props = {
  admin: Admin;
};

export default function StatusBar({ admin }: Props) {
  return (
    <div className="flex flex-row items-center justify-between h-16 px-4 border-b border-b-tertiary">
      <div>
        <Image src={"/logo.png"} alt="Chow logo" width={24} height={24} />
      </div>
      <div>
        <Avatar>
          <AvatarImage src="" />
          <AvatarFallback>{`${admin.firstname.charAt(0)}${admin.lastname.charAt(0)}`}</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
