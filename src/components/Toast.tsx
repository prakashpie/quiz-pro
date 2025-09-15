'use client';

import { useToast } from '@/context/ToastContext';

export default function Toasts() {
    const { toasts, hideToast } = useToast();

    if (!toasts.length) {
        return null;
    }

    return (
        <div className="toast-container">
            {toasts.map((toast) => (
                <div key={toast.id} className={`toast toast--visible toast--${toast.type}`}>
                    <div className={'toast__wrapper'}>
                        <div className={'toast__message'}>{toast.message}</div>
                        <div className={'toast__action'}>
                            <button className={'toast__action-button'} onClick={() => hideToast(toast.id)}>X</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}