import type { ReactNode } from "react";
import { Dialog as HeadlessDialog } from "@headlessui/react";
import { useNavigate } from "@remix-run/react";
import { HiXMark } from "react-icons/hi2";
import EmptyDialog from "./empty.dialog";

type Props = {
  title: string;
  children: ReactNode;
};

export default function Dialog({ title, children }: Props) {
  const navigate = useNavigate();

  function closeModal() {
    navigate(-1);
  }

  return (
    <EmptyDialog>
      <div className="flex flex-row items-center justify-between">
        <HeadlessDialog.Title
          as="h3"
          className="text-lg font-medium leading-6 text-gray-900"
        >
          {title}
        </HeadlessDialog.Title>
        <HiXMark
          className="cursor-pointer stroke-1"
          onClick={() => closeModal()}
        />
      </div>
      {children}
    </EmptyDialog>
  );
}
