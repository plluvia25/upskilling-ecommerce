import { ApiError } from "./ApiError";

export async function httpGet<T>(url: string): Promise<T>{
    const response = await fetch(url);

    if (!response.ok) {
        throw new ApiError(
            response.status, 
            'Request failed with status ${response.statusText}');
    }

    return response.json() as Promise<T>;
}