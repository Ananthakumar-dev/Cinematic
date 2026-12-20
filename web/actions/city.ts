"use server"

import { citySegment } from "@/lib/common"
import { CityFormInput } from "@/schema/city"

export const addCity = async (data: CityFormInput) => {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
        if(value !== null && value !== undefined) formData.append(key, value);
    })

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${citySegment}/login`, {
        method: "POST",
        body: formData
    })

    if (!response.ok) {
        throw new Error("Failed to add city. Try again later.")
    }

    const result = await response.json();
    return result;
}