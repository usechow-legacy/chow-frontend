import { createContext, Fragment, useContext, type ReactNode } from "react";
import { Dialog as HeadlessDialog, Transition } from "@headlessui/react";
import { HiXMark } from "react-icons/hi2";

type DialogContextType = {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
};

const DialogContext = createContext<DialogContextType>({
  isOpen: false,
  setIsOpen: (value) => {},
});

export function Dialog({
  children,
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  children: ReactNode;
}) {
  return (
    <DialogContext.Provider
      value={{
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </DialogContext.Provider>
  );
}

export function DialogContent({ children }: { children: ReactNode }) {
  const dialogContext = useContext(DialogContext);

  return (
    <Transition.Root show={dialogContext.isOpen} as={Fragment}>
      <HeadlessDialog
        as="div"
        className="relative z-10"
        onClose={dialogContext.setIsOpen}
      >
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25 transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              enterTo="opacity-100 translate-y-0 sm:scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 translate-y-0 sm:scale-100"
              leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            >
              <HeadlessDialog.Panel className="p-4 text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
                {children}
              </HeadlessDialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </HeadlessDialog>
    </Transition.Root>
  );
}

export function DialogHeading({ title }: { title: string }) {
  const dialogContext = useContext(DialogContext);

  return (
    <div className="flex flex-row items-center justify-between">
      <HeadlessDialog.Title
        as="h3"
        className="text-lg font-medium leading-6 text-gray-900"
      >
        {title}
      </HeadlessDialog.Title>
      <HiXMark
        className="cursor-pointer stroke-1"
        onClick={() => dialogContext.setIsOpen(false)}
      />
    </div>
  );
}

export function DialogBody({ children }: { children: ReactNode }) {
  return <div className="mt-4">{children}</div>;
}

// eslint-disable-next-line no-lone-blocks
{
  /* <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                  <div className="sm:flex sm:items-start">
                    <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                      <HeadlessDialog.Title
                        as="h3"
                        className="text-base font-semibold leading-6 text-gray-900"
                      >
                        Deactivate account
                      </HeadlessDialog.Title>
                      <div className="mt-2">
                        <p className="text-sm text-gray-500">
                          Are you sure you want to deactivate your account? All
                          of your data will be permanently removed. This action
                          cannot be undone.
                        </p>
                        {children}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                  <button
                    type="button"
                    className="inline-flex w-full justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-500 sm:ml-3 sm:w-auto"
                    onClick={() => dialogContext.setIsOpen(false)}
                  >
                    Deactivate
                  </button>
                  <button
                    type="button"
                    className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                    onClick={() => dialogContext.setIsOpen(false)}
                  >
                    Cancel
                  </button>
                </div> */
}

// export default function Dialog({ title, children }: Props) {
//   const navigate = useNavigate();

//   function closeModal() {
//     navigate(-1);
//   }

//   return (
//     <EmptyDialog>
//       <div className="flex flex-row items-center justify-between">
//         <HeadlessDialog.Title
//           as="h3"
//           className="text-lg font-medium leading-6 text-gray-900"
//         >
//           {title}
//         </HeadlessDialog.Title>
//         <HiXMark
//           className="cursor-pointer stroke-1"
//           onClick={() => closeModal()}
//         />
//       </div>
//       {children}
//     </EmptyDialog>
//   );
// }

export default {};
