import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { HiXMark } from "react-icons/hi2";
import type { DialogState } from "~/interfaces/core.type";

type Props = {
  sheetState: DialogState;
  title: string;
  onClose?: () => void;
  children: React.ReactNode;
};

export function SideSheet({ sheetState, title, onClose, children }: Props) {
  const onCloseDialog = (isOpen: boolean) => {
    sheetState.setIsOpen(isOpen);
    onClose && onClose();
  };

  return (
    <Transition.Root show={sheetState.isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={onCloseDialog}>
        <Transition.Child
          as={Fragment}
          enter="ease-in-out duration-500"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in-out duration-500"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25 transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full">
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-in-out duration-500 sm:duration-700"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-500 sm:duration-700"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <Dialog.Panel className="pointer-events-auto relative flex">
                  <div className="flex h-full flex-col overflow-y-scroll bg-white py-6">
                    <div className="px-4 sm:px-6 flex flex-row justify-between items-center">
                      <Dialog.Title className="text-lg font-medium leading-6 text-gray-900">
                        {title}
                      </Dialog.Title>

                      <button
                        type="button"
                        className="outline-none"
                        onClick={() => onCloseDialog(false)}
                      >
                        <span />
                        <span className="sr-only">Close panel</span>
                        <HiXMark className="stroke-1" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="relative mt-6 flex-1 px-4 sm:px-6">
                      {children}
                    </div>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}
