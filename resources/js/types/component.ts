export interface Button {
    variant?: "primary" | "secondary" | "danger" | "stamp";
    size?: "sm" | "md" | "lg";
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    loading?: boolean;
    fullWidth?: boolean;
}

export interface Input {
    modelValue: string | boolean;
    label?: string;
    placeholder?: string;
    type?: string;
    error?: string;
    disabled?: boolean;
    required?: boolean;
    id?: string;
}

export type Component = {
    button: Button;
    input: Input;
};
