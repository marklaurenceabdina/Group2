import { useEffect } from 'react';

/**
 * Hook to dynamically set the page title
 * @param title - The page title (will be suffixed with " - Water Land Resort")
 */
export function usePageTitle(title: string) {
    useEffect(() => {
        const fullTitle = title ? `${title} - Water Land Resort` : 'Water Land Resort - Management System';
        document.title = fullTitle;

        // Cleanup: Reset to default title when component unmounts
        return () => {
            document.title = 'Water Land Resort - Management System';
        };
    }, [title]);
}
