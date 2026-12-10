import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const initialFormData = {
  fullname: '',
  email: '',
  phone: '',
  organization: '',
  message: '',
  consent: false
};

export const useFormStore = create(
  persist(
    (set) => ({
      formData: initialFormData,
      isLoading: false,
      status: '',
      statusType: '',
      updateField: (name, value) =>
        set((state) => ({
          formData: { ...state.formData, [name]: value },
          status: '',
          statusType: ''
        })),
      setLoading: (value) => set({ isLoading: value }),
      setStatus: (status, statusType) => set({ status, statusType }),
      resetForm: () => set({ formData: initialFormData })
    }),
    {
      name: 'travelWayFeedbackDataReact',
      partialize: (state) => ({ formData: state.formData })
    }
  )
);
