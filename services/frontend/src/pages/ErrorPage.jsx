import { useRouteError } from "react-router-dom";

export default function ErrorPage() {
    const error = useRouteError();
    console.error(error);

    // Extract error information
    const errorMessage = error?.message || error?.data || "Unknown error occurred";
    const errorStatus = error?.status || error?.statusCode;
    const errorStatusText = error?.statusText;
    const errorStack = error?.stack;

    return (
        <div className="error-page">
            <h1>Oops! Something went wrong</h1>

            {errorStatus && (
                <p className="error-status">
                    <strong>Status: {errorStatus}</strong>
                    {errorStatusText && ` (${errorStatusText})`}
                </p>
            )}

            <p className="error-message">
                <strong>Error:</strong> {errorMessage}
            </p>

            {errorStack && (
                <div className="error-stack">
                    <details>
                        <summary>Error Details (Developer Only)</summary>
                        <pre>{errorStack}</pre>
                    </details>
                </div>
            )}

            <div className="error-actions">
                <button onClick={() => window.history.back()}>Go Back</button>
                <button onClick={() => window.location.href = '/'}>Go Home</button>
            </div>
        </div>
    );
}