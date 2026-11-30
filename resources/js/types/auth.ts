export interface Login {
    email: string;
    password: string;
    rememberMe: boolean;
}

export type User = {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};

export type Auth = {
    login: Login;
    user: User;
};
