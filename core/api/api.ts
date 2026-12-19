import api from "../config/api"

export const CreateData = async (data: any) => {
    try {
        const res: any = api.post("/api/mock/support/requests", data)
        return res?.data
    } catch (err) {
        throw err
    }
}