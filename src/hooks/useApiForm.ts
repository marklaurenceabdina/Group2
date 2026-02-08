import { useState, useCallback } from 'react';
import { AxiosError } from 'axios';

interface FormErrors {
    [key: string]: string[];
}

interface UseApiFormState {
    values: Record<string, any>;
    errors: FormErrors;
    touched: Record<string, boolean>;
    isSubmitting: boolean;
    isSubmitted: boolean;
    errorMessage: string | null;
}

interface UseApiFormReturn extends UseApiFormState {
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    handleBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    handleSubmit: (onSubmit: (values: Record<string, any>) => Promise<any>) => (e: React.FormEvent) => Promise<void>;
    reset: () => void;
    setFieldValue: (field: string, value: any) => void;
    setFieldError: (field: string, error: string) => void;
}

/**
 * Custom hook for managing forms with API validation
 * @param initialValues - Initial form field values
 * @returns Form state and handlers
 */
export function useApiForm(initialValues: Record<string, any>): UseApiFormReturn {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState<FormErrors>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleChange = useCallback((
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value, type } = e.target;
        const inputValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

        setValues(prev => ({
            ...prev,
            [name]: inputValue,
        }));

        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: [],
            }));
            setErrorMessage(null);
        }
    }, [errors]);

    const handleBlur = useCallback((
        e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name } = e.target;
        setTouched(prev => ({
            ...prev,
            [name]: true,
        }));
    }, []);

    const handleSubmit = useCallback(
        (onSubmit: (values: Record<string, any>) => Promise<any>) =>
            async (e: React.FormEvent) => {
                e.preventDefault();
                setIsSubmitting(true);
                setErrorMessage(null);
                setErrors({});

                try {
                    await onSubmit(values);
                    setIsSubmitted(true);
                    // Reset touched and errors after successful submission
                    setTimeout(() => {
                        setTouched({});
                        setIsSubmitted(false);
                    }, 2000);
                } catch (err: any) {
                    // Handle Laravel validation errors
                    if (err.response?.status === 422) {
                        const validationErrors = err.response.data.errors;
                        setErrors(validationErrors);
                    } else {
                        const message = err.response?.data?.message || err.message || 'An error occurred';
                        setErrorMessage(message);
                    }
                } finally {
                    setIsSubmitting(false);
                }
            },
        [values]
    );

    const reset = useCallback(() => {
        setValues(initialValues);
        setErrors({});
        setTouched({});
        setIsSubmitting(false);
        setIsSubmitted(false);
        setErrorMessage(null);
    }, [initialValues]);

    const setFieldValue = useCallback((field: string, value: any) => {
        setValues(prev => ({
            ...prev,
            [field]: value,
        }));
    }, []);

    const setFieldError = useCallback((field: string, error: string) => {
        setErrors(prev => ({
            ...prev,
            [field]: [error],
        }));
    }, []);

    return {
        values,
        errors,
        touched,
        isSubmitting,
        isSubmitted,
        errorMessage,
        handleChange,
        handleBlur,
        handleSubmit,
        reset,
        setFieldValue,
        setFieldError,
    };
}

export default useApiForm;
