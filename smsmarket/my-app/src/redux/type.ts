export interface IUser {
    input: string;
    password: string;
  }
  export interface findUser {
    ok: boolean;
    user?: {
      createdAt: string
      email: string
      fullName: string
      updatedAt: string
      _id: string;
      role: string;
    };
    msg?: string;
  }