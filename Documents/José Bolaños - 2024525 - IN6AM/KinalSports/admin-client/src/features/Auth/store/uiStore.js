 import { create } from "zustand";

 export const useUIStore = create ((set) => ({
    modal: null,
    confirm: null,

    openModal: (title, message, onClose) =>
        set({
            modal: {title, message, onClose}
        }),
    
    closeModal: () => set({modal: null}),

    openConfirm: ({title, message, onCofirm, onCancel}) =>
        set({
            confiurm: {title, mesage, onConfirm, onCancel}
        }),
    closeConfirm: () => set({confirm: null})    
    
    })) 