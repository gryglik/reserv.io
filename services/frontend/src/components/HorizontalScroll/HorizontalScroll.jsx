import { useRef, useState, useEffect } from "react";

export default function HorizontalScroll({ children = undefined, getMorePages, totalPages, controlButtonClassName, horizonalScrollContainerClassName }) {
    const areChildrenValid = Array.isArray(children) && children.length > 0;

    const [currentPage, setCurrentPage] = useState(0);
    const [isLoading, setIsLoading] = useState(!areChildrenValid);

    const dynamicalyLoadedContentent = useRef([]);

    const hasInitialLoadingStarted = useRef(false);
    useEffect(() => {
        if (!hasInitialLoadingStarted.current && !areChildrenValid && dynamicalyLoadedContentent.current.length === 0) {
            hasInitialLoadingStarted.current = true;
            loadMoreContent(0);
        }
    }, [])

    function handleLeftClick() {
        if (currentPage > 0) {
            setCurrentPage((prevPage) => prevPage - 1);
        }
    }

    function handleRightClick() {
        if (currentPage < totalPages - 1) {
            const childrenLength = children?.length || 0;
            if (dynamicalyLoadedContentent.current.length + childrenLength <= currentPage + 1) {
                loadMoreContent(currentPage + 1);
            }
            else {
                setCurrentPage((prevPage) => prevPage + 1);
            }
        }
    }

    async function loadMoreContent(newPage) {
        setIsLoading(true);
        try {
            const newContent = await getMorePages(newPage);
            dynamicalyLoadedContentent.current.push(newContent);
            setCurrentPage(newPage);
        }
        catch (error) {
            console.error("Error loading more content:", error);
        }
        finally {
            setIsLoading(false);
        }
    }

    function getContentFromCurrentPage() {
        if (children?.length > currentPage) {
            return children[currentPage];
        }
        if (dynamicalyLoadedContentent.current[currentPage]) {
            return dynamicalyLoadedContentent.current[currentPage];
        }

    }

    return (
        <div className={horizonalScrollContainerClassName}>
            <button className={`${controlButtonClassName} primary` } disabled={currentPage === 0 || isLoading} onClick={handleLeftClick}>left</button>
            {isLoading ? <h1>loading..</h1> : getContentFromCurrentPage()}
            <button className={`${controlButtonClassName} primary` } disabled={currentPage === totalPages - 1 || isLoading} onClick={handleRightClick}>right</button>
        </div>
    )
}