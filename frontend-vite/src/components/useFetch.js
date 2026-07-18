import { useState, useEffect, useRef } from 'react';
import axios from 'axios';

// API Base URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

// Global memory cache to prevent infinite request loops
const requestCache = {};

const useFetch = (endpoint) => {
    const [data, setData] = useState(requestCache[endpoint] || null);
    const [loading, setLoading] = useState(!requestCache[endpoint]);
    const [error, setError] = useState(null);
    const isMounted = useRef(true);

    useEffect(() => {
        isMounted.current = true;
        const controller = new AbortController();

        const fetchData = async () => {
            if (requestCache[endpoint]) {
                setData(requestCache[endpoint]);
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                // Ensure trailing slash for Django
                const safeEndpoint = endpoint.endsWith('/') ? endpoint : `${endpoint}/`;

                const response = await axios.get(`${API_BASE_URL}${safeEndpoint}`, {
                    signal: controller.signal
                });

                if (isMounted.current) {
                    requestCache[endpoint] = response.data;
                    setData(response.data);
                    setError(null);
                }
            } catch (err) {
                if (axios.isCancel(err)) {
                    console.log(`[Network] Request aborted for ${endpoint}`);
                } else if (isMounted.current) {
                    console.error(`[API Error] ${endpoint}:`, err);

                    // Strict type-checking to prevent HTML stack trace leaks
                    let safeErrorMsg = "System unavailable. Please stand by.";
                    if (err.response?.data && typeof err.response.data === 'object' && err.response.data.error) {
                        safeErrorMsg = err.response.data.error;
                    } else if (err.message) {
                        safeErrorMsg = err.message;
                    }
                    setError(safeErrorMsg);
                }
            }
        };

        fetchData();

        return () => {
            isMounted.current = false;
            controller.abort();
        };
    }, [endpoint]);

    return { data, loading, error };
};

export default useFetch;