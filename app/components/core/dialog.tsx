import type { ReactNode } from "react";
import { Fragment } from "react";
import { Dialog as HeadlessDialog, Transition } from "@headlessui/react";
import { useNavigate } from "@remix-run/react";
import { IoClose } from "react-icons/io5";

type Props = {
  url: string;
  title: string;
  children: ReactNode;
};

export default function Dialog({ url, title, children }: Props) {
  const navigate = useNavigate();

  function closeModal() {
    navigate(url);
  }

  return (
    <Transition appear show={true} as={Fragment}>
      <HeadlessDialog as="div" className="relative z-10" onClose={closeModal}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex items-center justify-center min-h-full p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <HeadlessDialog.Panel className="p-4 overflow-hidden text-left align-middle transition-all transform bg-white rounded-2xl shadow-xl">
                <div>
                  <div className="flex flex-row items-center justify-between">
                    <HeadlessDialog.Title
                      as="h3"
                      className="text-lg font-medium leading-6 text-gray-900"
                    >
                      {title}
                    </HeadlessDialog.Title>
                    <IoClose
                      className="cursor-pointer"
                      onClick={() => closeModal()}
                    />
                  </div>
                  {children}
                </div>
              </HeadlessDialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </HeadlessDialog>
    </Transition>
  );
}
