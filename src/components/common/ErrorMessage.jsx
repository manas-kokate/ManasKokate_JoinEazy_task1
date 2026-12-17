import Button from "./Button";

export default function ErrorMessage({ message, onRetry }) {
    return (
        <div
            role="alert"
            className="flex flex-col items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800 sm:flex-row sm:items-center sm:justify-between"
        >
            <p className="text-sm">{message}</p>
            {onRetry && (
                <Button variant="danger" size="sm" onClick={onRetry}>
                    Try again
                </Button>
            )}
        </div>
    );
}