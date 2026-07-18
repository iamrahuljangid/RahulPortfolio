import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const FALLBACK_STATE = {
    data: {
        about: null,
        projects: [],
        skills: [],
        experiences: [],
        certifications: [],
        notes: [],
        education: []
    },
    loading: true,
    error: null,
    isLoaded: false,
    setIsLoaded: () => { },
};

const DataContext = createContext(FALLBACK_STATE);
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

export const DataProvider = ({ children }) => {
    const [data, setData] = useState({
        about: null,
        projects: [],
        skills: [],
        experiences: [],
        certifications: [],
        notes: [],
        education: []
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const endpoints = ['about', 'projects', 'skills', 'experience', 'certifications', 'notes', 'education'];

                const responses = await Promise.allSettled(
                    endpoints.map(ep => axios.get(`${API_BASE_URL}/api/${ep}/`))
                );

                const responseData = responses.map(res => res.status === 'fulfilled' ? res.value.data : null);

                // Django Pagination Handler
                const getArray = (apiData) => Array.isArray(apiData) ? apiData : (apiData?.results || []);
                const getFirst = (apiData) => {
                    const arr = getArray(apiData);
                    return arr.length > 0 ? arr[0] : null;
                };

                setData({
                    about: getFirst(responseData[0]),
                    projects: getArray(responseData[1]),
                    skills: getArray(responseData[2]),
                    experiences: getArray(responseData[3]),
                    certifications: getArray(responseData[4]),
                    notes: getArray(responseData[5]),
                    education: getArray(responseData[6])
                });
            } catch (err) {
                console.error("Data Fetch Error:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAllData();
    }, []);

    return (
        <DataContext.Provider value={{ data, loading, error, isLoaded, setIsLoaded }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const ctx = useContext(DataContext);
    return ctx ?? FALLBACK_STATE;
};