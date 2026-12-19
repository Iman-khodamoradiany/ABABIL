import { useMutation } from "@tanstack/react-query"
import { CreateData } from "./api"

export const useCreate = () => {
    return useMutation({
        mutationFn: (data) => CreateData(data)
    })
}