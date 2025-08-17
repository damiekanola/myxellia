// "use client";

// import { createContext, useContext, useState, ReactNode } from "react";

// type ModalContextType = {
//   isOpen: boolean;
//   openModal: () => void;
//   closeModal: () => void;
// };

// const ModalContext = createContext<ModalContextType | undefined>(undefined);

// export function ModalProvider({ children }: { children: ReactNode }) {
//   const [isOpen, setIsOpen] = useState(false);

//   const openModal = () => setIsOpen(true);
//   const closeModal = () => setIsOpen(false);

//   return (
//     <ModalContext.Provider value={{ isOpen, openModal, closeModal }}>
//       {children}
//     </ModalContext.Provider>
//   );
// }

// export function useModal() {
//   const context = useContext(ModalContext);
//   if (!context) {
//     throw new Error("useModal must be used inside ModalProvider");
//   }
//   return context;
// }

"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type ModalContextType = {
  isBudgetModalOpen: boolean;
  openBudgetModal: () => void;
  closeBudgetModal: () => void;

  isCalendarOpen: boolean;
  openCalendar: () => void;
  closeCalendar: () => void;
};

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  return (
    <ModalContext.Provider
      value={{
        isBudgetModalOpen,
        openBudgetModal: () => setIsBudgetModalOpen(true),
        closeBudgetModal: () => setIsBudgetModalOpen(false),

        isCalendarOpen,
        openCalendar: () => setIsCalendarOpen(true),
        closeCalendar: () => setIsCalendarOpen(false),
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used inside ModalProvider");
  }
  return context;
}
