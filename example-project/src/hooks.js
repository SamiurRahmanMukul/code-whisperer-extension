"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useLocalStorage = exports.useApi = void 0;
const react_1 = require("react");
const apiClient_1 = require("./apiClient");
// Common custom hook pattern
const useApi = (url) => {
  const [data, setData] = (0, react_1.useState)(null);
  const [loading, setLoading] = (0, react_1.useState)(true);
  const [error, setError] = (0, react_1.useState)(null);
  (0, react_1.useEffect)(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await apiClient_1.apiClient.get(url);
        setData(response.data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [url]);
  return { data, loading, error };
};
exports.useApi = useApi;
// Another common pattern
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = (0, react_1.useState)(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });
  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error saving to localStorage:", error);
    }
  };
  return [storedValue, setValue];
};
exports.useLocalStorage = useLocalStorage;
//# sourceMappingURL=hooks.js.map
