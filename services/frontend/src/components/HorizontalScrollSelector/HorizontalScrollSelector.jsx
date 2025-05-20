import { useState, useRef } from "react";

export default function HorizontalScrollMenu({ pagesToDisplay, loadPage, totalNumberOfPages }) { // tutaj guzik z ustawionym on click
    const [currentPageIndex, setCurrentPageIndex] = useState(0);
    const additionallyLoadedPages = useRef([]);

    if (pagesToDisplay.length >= totalNumberOfPages && !loadPage) {
        throw new Error('You need to provide loadPage function when pagesToDisplay.length >= totalNumberOfPages');
    }

    let mainContent;
    if (currentPageIndex < pagesToDisplay.length) {
        mainContent = pagesToDisplay[currentPageIndex]
    }
    else {
        mainContent = additionallyLoadedPages.current[currentPageIndex - pagesToDisplay.length];
    }


    return (
        <div>
            <button onClick={handleMoveLeft}>left</button>
            <div>
                {mainContent}
            </div>
            <button onClick={handleMoveRight}>right</button>
        </div>
    )

    function handleMoveLeft() {
        console.log('left');
        if (currentPageIndex !== 0) {
            setCurrentPageIndex(prev => prev - 1);
        }

    }
    function handleMoveRight() {
        if (currentPageIndex + 1 < totalNumberOfPages) {
            loadMorePagesIfNeccesary();
            setCurrentPageIndex(prev => prev + 1);
        }
    }

    function loadMorePagesIfNeccesary() {
        const nextPageIndex = currentPageIndex + 1;
        if (nextPageIndex >= pagesToDisplay.length
            && additionallyLoadedPages.current.length <= nextPageIndex - pagesToDisplay.length
        ) {
            const pageIndexInAdditionallyLoadedPages = nextPageIndex - pagesToDisplay.length;
            additionallyLoadedPages.current[pageIndexInAdditionallyLoadedPages] = loadPage(nextPageIndex);

        }

    }
}


// dwa przypadki 
// 1. wystaje następna strona  np 23 elementy, strony po 7 - wtedy 4 strony 
// 2. nie wystaje
// 3. przewijać po jednym, ale na wejście trafiają całe strony ?
// strona moze mięć np tylko jeden element