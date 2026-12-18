import Header from "./Header";
import ErrorMessage from "../common/ErrorMessage";
import { useData } from "../../context/DataContext";

export default function Layout({ children }) {
    const { error, retry } = useData();

    return (
        <div className="min-h-screen bg-slate-50">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-white"
            >
                Skip to main content
            </a>
            <Header />
            <main
                id="main-content"
                tabIndex={-1}
                className="mx-auto max-w-5xl px-4 py-6 focus:outline-none sm:py-8"
            >
                {error && (
                    <div className="mb-6">
                        <ErrorMessage message={error} onRetry={retry} />
                    </div>
                )}
                {children}
            </main>
        </div>
    );
}