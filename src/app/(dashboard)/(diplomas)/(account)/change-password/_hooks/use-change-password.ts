import { changePassword } from "@/lib/apis/change-password.api"
import { ChangePasswordFields } from "@/lib/types/auth"
import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"

export default function useChangePassword() {
    const { isPending, error, mutate } = useMutation({
        mutationFn: async (fields: ChangePasswordFields) => {
            const response = await changePassword(fields)

            if (!response?.status) {
                throw new Error(response?.message || "Failed to change password")
            }
            return response
        },
        onSuccess: () => {
            toast.success("Password changed successfully", { position: "bottom-right" });
        },
    })

    return { isPending, error, changePassword: mutate }
}