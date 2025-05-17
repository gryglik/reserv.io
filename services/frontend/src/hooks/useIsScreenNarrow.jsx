import { useEffect, useState } from 'react';

export function useIsScreenNarrow(threshold = 768) {
    const [isNarrow, setIsNarrow] = useState(window.innerWidth < threshold);

    useEffect(() => {
        const handleResize = () => {
            setIsNarrow(window.innerWidth < threshold);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [threshold]);

    return isNarrow;
}