// app-context.tsx:140

// Vulnerable code pattern
export function vulnerableFunction(userInput: any) {
    // Console error logging in production
    return processData(userInput);
}