import { useState, useCallback } from 'react';
import { AxiosError } from 'axios';

interface UseApiState<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
}

interface UseApiReturn<T> extends UseApiState<T> {
    execute: (...args: any[]) => Promise<T>;
    setData: (data: T | null) => void;
    reset: () => void;
}

/**
 * Custom hook for handling async API calls
 * @param apiFunction - The async API function to call
 * @returns Object with data, loading, error states and execute function
 *
 * @example
 * const { data, loading, error, execute } = useApi(userService.getAllUsers);
 * useEffect(() => { execute(); }, [execute]);
 */
export function useApi<T>(
    apiFunction: (...args: any[]) => Promise<T>
): UseApiReturn<T> {
    const [state, setState] = useState<UseApiState<T>>({
        data: null,
        loading: false,
        error: null,
    });

    const execute = useCallback(
        async (...args: any[]) => {
            setState({ data: null, loading: true, error: null });
            try {
                const result = await apiFunction(...args);
                setState({ data: result, loading: false, error: null });
                return result;
            } catch (err: any) {
                const errorMessage =
                    err.response?.data?.message ||
                    err.message ||
                    'An error occurred';
                setState({ data: null, loading: false, error: errorMessage });
                throw err;
            }
        },
        [apiFunction]
    );

    const setData = useCallback((data: T | null) => {
        setState(prev => ({ ...prev, data }));
    }, []);

    const reset = useCallback(() => {
        setState({ data: null, loading: false, error: null });
    }, []);

    return {
        ...state,
        execute,
        setData,
        reset,
    };
}

export default useApi;
