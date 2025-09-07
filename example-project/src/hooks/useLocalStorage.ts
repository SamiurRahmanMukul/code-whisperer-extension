import { useCallback, useEffect, useState } from "react";

type SetValue<T> = T | ((val: T) => T);

/**
 * Custom hook for localStorage management with TypeScript support
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: SetValue<T>) => void, () => void] {
  // Get value from localStorage or use initial value
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  /**
   * Set value in state and localStorage
   */
  const setValue = useCallback(
    (value: SetValue<T>) => {
      try {
        // Allow value to be a function so we have the same API as useState
        const valueToStore = value instanceof Function ? value(storedValue) : value;

        // Save state
        setStoredValue(valueToStore);

        // Save to localStorage
        if (typeof window !== "undefined") {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        }
      } catch (error) {
        console.error(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, storedValue]
  );

  /**
   * Remove value from localStorage and reset to initial value
   */
  const removeValue = useCallback(() => {
    try {
      setStoredValue(initialValue);
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(key);
      }
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  }, [key, initialValue]);

  /**
   * Listen for changes to localStorage from other tabs/windows
   */
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error(`Error parsing localStorage value for key "${key}":`, error);
        }
      } else if (e.key === key && e.newValue === null) {
        // Key was removed
        setStoredValue(initialValue);
      }
    };

    if (typeof window !== "undefined") {
      window.addEventListener("storage", handleStorageChange);

      return () => {
        window.removeEventListener("storage", handleStorageChange);
      };
    }
  }, [key, initialValue]);

  return [storedValue, setValue, removeValue];
}

/**
 * Hook for managing arrays in localStorage
 */
export function useLocalStorageArray<T>(key: string, initialValue: T[] = []): [T[], (item: T) => void, (item: T) => void, (predicate: (item: T) => boolean) => void, () => void] {
  const [array, setArray, removeArray] = useLocalStorage<T[]>(key, initialValue);

  /**
   * Add item to array
   */
  const addItem = useCallback(
    (item: T) => {
      setArray((prev) => [...prev, item]);
    },
    [setArray]
  );

  /**
   * Remove item from array
   */
  const removeItem = useCallback(
    (item: T) => {
      setArray((prev) => prev.filter((i) => i !== item));
    },
    [setArray]
  );

  /**
   * Remove items matching predicate
   */
  const removeItems = useCallback(
    (predicate: (item: T) => boolean) => {
      setArray((prev) => prev.filter((item) => !predicate(item)));
    },
    [setArray]
  );

  /**
   * Clear array
   */
  const clearArray = useCallback(() => {
    setArray([]);
  }, [setArray]);

  return [array, addItem, removeItem, removeItems, clearArray];
}

/**
 * Hook for managing objects in localStorage
 */
export function useLocalStorageObject<T extends Record<string, any>>(key: string, initialValue: T): [T, (updates: Partial<T>) => void, (key: keyof T) => void, () => void] {
  const [object, setObject, removeObject] = useLocalStorage<T>(key, initialValue);

  /**
   * Update object properties
   */
  const updateObject = useCallback(
    (updates: Partial<T>) => {
      setObject((prev) => ({ ...prev, ...updates }));
    },
    [setObject]
  );

  /**
   * Remove property from object
   */
  const removeProperty = useCallback(
    (propertyKey: keyof T) => {
      setObject((prev) => {
        const newObject = { ...prev };
        delete newObject[propertyKey];
        return newObject;
      });
    },
    [setObject]
  );

  /**
   * Reset object to initial value
   */
  const resetObject = useCallback(() => {
    setObject(initialValue);
  }, [setObject, initialValue]);

  return [object, updateObject, removeProperty, resetObject];
}

/**
 * Hook for managing a set in localStorage
 */
export function useLocalStorageSet<T>(key: string, initialValue: T[] = []): [Set<T>, (item: T) => void, (item: T) => void, (item: T) => boolean, () => void] {
  const [array, setArray] = useLocalStorage<T[]>(key, initialValue);
  const set = new Set(array);

  /**
   * Add item to set
   */
  const add = useCallback(
    (item: T) => {
      if (!set.has(item)) {
        setArray((prev) => [...prev, item]);
      }
    },
    [set, setArray]
  );

  /**
   * Remove item from set
   */
  const remove = useCallback(
    (item: T) => {
      if (set.has(item)) {
        setArray((prev) => prev.filter((i) => i !== item));
      }
    },
    [set, setArray]
  );

  /**
   * Check if set has item
   */
  const has = useCallback(
    (item: T): boolean => {
      return set.has(item);
    },
    [set]
  );

  /**
   * Clear set
   */
  const clear = useCallback(() => {
    setArray([]);
  }, [setArray]);

  return [set, add, remove, has, clear];
}

/**
 * Hook for managing boolean flags in localStorage
 */
export function useLocalStorageBoolean(key: string, initialValue: boolean = false): [boolean, () => void, () => void, () => void, (value: boolean) => void] {
  const [value, setValue] = useLocalStorage<boolean>(key, initialValue);

  /**
   * Set to true
   */
  const setTrue = useCallback(() => {
    setValue(true);
  }, [setValue]);

  /**
   * Set to false
   */
  const setFalse = useCallback(() => {
    setValue(false);
  }, [setValue]);

  /**
   * Toggle value
   */
  const toggle = useCallback(() => {
    setValue((prev) => !prev);
  }, [setValue]);

  return [value, setTrue, setFalse, toggle, setValue];
}

/**
 * Hook for managing counters in localStorage
 */
export function useLocalStorageCounter(key: string, initialValue: number = 0): [number, () => void, () => void, (amount?: number) => void, (amount?: number) => void, () => void] {
  const [count, setCount] = useLocalStorage<number>(key, initialValue);

  /**
   * Increment counter
   */
  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, [setCount]);

  /**
   * Decrement counter
   */
  const decrement = useCallback(() => {
    setCount((prev) => prev - 1);
  }, [setCount]);

  /**
   * Increase by amount
   */
  const increase = useCallback(
    (amount: number = 1) => {
      setCount((prev) => prev + amount);
    },
    [setCount]
  );

  /**
   * Decrease by amount
   */
  const decrease = useCallback(
    (amount: number = 1) => {
      setCount((prev) => prev - amount);
    },
    [setCount]
  );

  /**
   * Reset counter
   */
  const reset = useCallback(() => {
    setCount(initialValue);
  }, [setCount, initialValue]);

  return [count, increment, decrement, increase, decrease, reset];
}
