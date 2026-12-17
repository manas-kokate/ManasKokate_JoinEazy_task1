import Header from "./Header";
import ErrorMessage from "../common/ErrorMessage";
import { useData } from "../../context/DataContext";

export default function Layout({ children }) {
    const { error, retry } = useData();

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />
            <main className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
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