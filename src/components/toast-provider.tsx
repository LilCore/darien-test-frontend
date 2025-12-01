'use client';
import { ToastContainer } from 'react-toastify';
export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <ToastContainer />
      {children}
    </>
  );
};
