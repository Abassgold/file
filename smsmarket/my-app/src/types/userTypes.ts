export interface IUser {
    fullName?: string;
    email: string;
    password: string;
}
export interface findUser {
    ok: boolean;
    user?: {
        createdAt: string
        email: string
        role: string
        fullName: string
        updatedAt: string
        _id: string
    };
    msg?: string;
}