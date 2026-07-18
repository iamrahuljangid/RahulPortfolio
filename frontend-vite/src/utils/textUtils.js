// Global utility to normalize text line breaks
export const normalizeLineBreaks = (text) => {
    if (!text) return text;
    return String(text)
        .replace(/\\r\\n/g, '\n')
        .replace(/\\n/g, '\n')
        .replace(/\r\n/g, '\n')
        .replace(/\r/g, '\n');
};