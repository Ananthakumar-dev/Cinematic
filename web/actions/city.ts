"use server"

import { citySegment } from "@/lib/common"
import { CityFormInput } from "@/schema/city"
import { ApiResponse } from "@/types/api";
import { City } from "@/types/city";

export const addCity = async (data: CityFormInput): Promise<ApiResponse<City>> => {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
        if(value !== null && value !== undefined) formData.append(key, value);
    })

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${citySegment}/add`, {
        method: "POST",
        body: formData
    })

    if (!response.ok) {
        throw new Error("Failed to add city. Try again later.")
    }

    const result: ApiResponse<City> = await response.json();
    return result;
}

export const getCities = async (): Promise<ApiResponse<City[]>> => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${citySegment}`, {
        method: "GET",
    })

    if (!response.ok) {
        throw new Error("Failed to get cities. Try again later.")
    }

    const result: ApiResponse<City[]> = await response.json();
    return result;
}