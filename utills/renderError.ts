export const renderError = (code:number, message: string) => {
    const error = new Error(message);
    (error as any).statusCode = code;
     throw error;
}