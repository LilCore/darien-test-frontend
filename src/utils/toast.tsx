import { toast } from 'react-toastify';

const bl = 'top-right';

export const showSuccessToast = (msg?: string) => {
  console.log('showSuccessToast', { msg });
  toast.success(msg || 'Your analysis has been saved', {
    toastId: 'success-toast-id',
    position: bl,
    autoClose: 2000,
    hideProgressBar: true,
    closeOnClick: true,
    pauseOnHover: false,
    draggable: false,
    progress: undefined,
    theme: 'colored',
  });
};
export const showErrorToast = (msg: string) => {
  toast.success(msg, {
    toastId: 'error-toast-id',
    position: bl,
    autoClose: 2000,
    hideProgressBar: true,
    closeOnClick: true,
    pauseOnHover: false,
    draggable: false,
    progress: undefined,
    theme: 'colored',
    type: 'error',
  });
};
