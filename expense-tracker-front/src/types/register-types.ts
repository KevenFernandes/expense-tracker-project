export type RegisterState = {
  username: string;
  email: string;
  password: string;
};

export type RegisterFormState = {
  success: boolean;
  state: RegisterState;
  message?: string;
  errors?: {
    username?: string[];
    email?: string[];
    password?: string[];
    other?: string[];
  };
};

export const initialStateRegister: RegisterFormState = {
  success: false,
  state: {
    username: "",
    email: "",
    password: "",
  },
};
