"use client"

import { changePasswordSchema } from "@/lib/schemes/auth.schema"
import { ChangePasswordFields } from "@/lib/types/auth"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, SubmitHandler, useForm } from "react-hook-form"
import useChangePassword from "../_hooks/use-change-password"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { ErrorMessage } from "@/components/shared/form-error-message"
import { Button } from "@/components/ui/button"

export default function ChangePasswordForm() {
    //Mutation
    const { isPending, error, changePassword } = useChangePassword()


    const form = useForm<ChangePasswordFields>({
        defaultValues: {
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        },
        resolver: zodResolver(changePasswordSchema),
    })

    const onSubmit: SubmitHandler<ChangePasswordFields> = async (values) => {
        changePassword(values, { onSuccess: () => form.reset() });
    }

    return (
        <form onSubmit={form.handleSubmit(onSubmit)}>
            {/* Current Password */}
            <FieldGroup>
                <Controller
                    name="currentPassword"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="currentPassword">
                                Current Password
                            </FieldLabel>

                            <Input
                                type="password"
                                {...field}
                                id="currentPassword"
                                aria-invalid={fieldState.invalid}
                                placeholder="********"
                                autoComplete="current-password"
                            />

                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )}
                />
            </FieldGroup>

            {/* New Password */}
            <FieldGroup className="mt-6">
                <Controller
                    name="newPassword"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="newPassword">
                                New Password
                            </FieldLabel>

                            <Input
                                type="password"
                                {...field}
                                id="newPassword"
                                aria-invalid={fieldState.invalid}
                                placeholder="********"
                                autoComplete="new-password"
                            />

                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )}
                />
            </FieldGroup>

            {/* Confirm New Password */}
            <FieldGroup className="mt-6">
                <Controller
                    name="confirmPassword"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="confirmPassword">
                                Confirm New Password
                            </FieldLabel>

                            <Input
                                type="password"
                                {...field}
                                id="confirmPassword"
                                aria-invalid={fieldState.invalid}
                                placeholder="********"
                                autoComplete="new-password"
                            />

                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )}
                />
            </FieldGroup>

            {/* Error Message */}
            {error && <ErrorMessage message={error.message} />}

            {/* Button */}
            <Button
                type="submit"
                disabled={
                    isPending ||
                    (!form.formState.isValid && form.formState.isSubmitted)
                }
                className="w-full mt-6"
            >
                {isPending ? "Updating..." : "Update Password"}
            </Button>
        </form>
    )
}
