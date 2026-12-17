import { useEffect, useState } from "react";
import { loadFromStorage, saveToStorage } from "../utils/storage";

export default function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() =>
        loadFromStorage(
            key,
            typeof initialValue === "function" ? initialValue() : initialValue
        )
    );

    useEffect(() => {
        saveToStorage(key, value);
    }, [key, value]);

    return [value, setValue];
}