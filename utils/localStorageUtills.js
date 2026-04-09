
export const loadStateFromLocalStorage = (key) => {
    try {
        const serializeState = localStorage.getItem(key)
        if (serializeState === null) return undefined
        return JSON.parse(serializeState)
    } catch (err) {
        console.error(`Error loading state from localStorage for key "${key}":`, err);
        return undefined;
    }

}
export const saveStateToLocalStorage = (key, state) => {
    try {
        const serializeState = JSON.stringify(state)
        localStorage.setItem(key, serializeState)

    } catch (err) {
        console.error(`Error saving state to localStorage for key "${key}":`, err);

    }
}

export const removeStateToLocalStorage = (key) => {
    localStorage.removeItem(key)
}

