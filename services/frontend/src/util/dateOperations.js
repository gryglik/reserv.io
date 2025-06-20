export function dateToString(date) {
    return date.toISOString().split('T')[0]; // Format: YYYY-MM-DD
}