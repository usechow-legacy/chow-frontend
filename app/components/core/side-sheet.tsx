import { Dialog, Transition } from "@headlessui/react";
import { Fragment, createContext, useContext } from "react";
import { HiXMark } from "react-icons/hi2";

type SideSheetContextType = {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
};

const SideSheetContext = createContext<SideSheetContextType>({
  isOpen: false,
  setIsOpen: (value) => {},
});

export function SideSheet({
  isOpen,
  setIsOpen,
  children,
}: {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <SideSheetContext.Provider
      value={{
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </SideSheetContext.Provider>
  );
}

export function SideSheetContent({ children }: { children: React.ReactNode }) {
  const sideSheetContext = useContext(SideSheetContext);

  return (
    <Transition.Root show={sideSheetContext.isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-10"
        onClose={sideSheetContext.setIsOpen}
      >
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
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full ">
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
                    {children}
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

export function SideSheetHeading() {
  const sideSheetContext = useContext(SideSheetContext);

  return (
    <div className="px-4 sm:px-6 flex flex-row justify-between items-center">
      <Dialog.Title className="text-lg font-medium leading-6 text-gray-900">
        Panel title
      </Dialog.Title>

      <button
        type="button"
        className="outline-none"
        onClick={() => sideSheetContext.setIsOpen(false)}
      >
        <span />
        <span className="sr-only">Close panel</span>
        <HiXMark className="stroke-1" aria-hidden="true" />
      </button>
    </div>
  );
}

export function SideSheetBody({ children }: { children: React.ReactNode }) {
  return <div className="relative mt-6 flex-1 px-4 sm:px-6">{children}</div>;
}
