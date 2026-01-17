export type LoginState = {
  email: string;
  password: string;
};

export type LoginFormState = {
  success: boolean;
  errors?: {
    email?: string[];
    password?: string[];
    other?: string[];
  };
  state: LoginState;
  message?: string;
};

export const initialStateLoginForm: LoginFormState = {
  success: false,
  state: {
    email: "",
    password: "",
  },
};
