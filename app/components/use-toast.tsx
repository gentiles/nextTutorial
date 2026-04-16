"use client";
import React, { createContext, useContext, useState } from "react";

type ToastOptions = {
  title: string;
  description?: string;
  duration?: number;
};

type ToastItem = ToastOptions & {
  id: string;
};

type ToastContextValue = {
  toast: (options: ToastOptions) => void;
};

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const toast = ({ title, description, duration = 2000 }: ToastOptions) => {
    const id = typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2);

    setToasts((current) => [...current, { id, title, description, duration }]);

    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, duration);
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed right-4 top-4 z-50 flex flex-col gap-3">
        {toasts.map((toastItem) => (
          <div
            key={toastItem.id}
            className="max-w-sm rounded-xl border border-slate-800 bg-slate-950 p-4 text-white shadow-xl"
          >
            <div className="font-semibold">{toastItem.title}</div>
            {toastItem.description ? (
              <div className="mt-1 text-sm text-slate-300">{toastItem.description}</div>
            ) : null}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
