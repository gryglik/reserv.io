import React, { useState, useEffect, useRef } from 'react';

export default function HorizontalScroll({ children, totalElementsCount, getMorePages }) {
    const [currentPage, setCurrentPage] = useState(0);
    const [isLoading, setIsLoading] = useState(false);

    const additionallyLoadedPages = useRef([]);

    return (
        <div>
            <button onClick={handleMoveLeft} disabled={currentPage === 0 || isLoading}>left</button>
            <div>
                {getCurrentPageContent()}
            </div>
            <button onClick={handleMoveRight} disabled={currentPage === totalElementsCount - 1 || isLoading}>right</button>
        </div>
    );

    function getCurrentPageContent() {
        if (currentPage < children.length) {
            return children[currentPage];
        }
        else if (currentPage < children.length + additionallyLoadedPages.current.length) {
            return additionallyLoadedPages.current[currentPage - children.length];
        }
        else {
            return <div>Loading...</div>;
        }
    }

    function handleMoveLeft() {
        if (currentPage > 0) {
            setCurrentPage(currentPage - 1);
        }
    }

    function handleMoveRight() {
        const newPage = currentPage + 1;
        if (newPage >= totalElementsCount) {
            return;
        }

        if (getMorePages !== undefined && children.length + additionallyLoadedPages.current.length === newPage) {

            fetchMorePages(newPage);
        }
        setCurrentPage(newPage);
    }

    async function fetchMorePages(page) {
        setIsLoading(true);
        const newlyLoadedPage = await getMorePages(page);
        additionallyLoadedPages.current.push(newlyLoadedPage);
        setIsLoading(false);
    }
}