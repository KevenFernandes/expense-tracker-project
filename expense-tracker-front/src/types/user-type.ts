/* UPDATE INFO USER */

export interface UserInfoInterface {
  username: string;
  email: string;
}

export const initialUserInfo: UserInfoInterface = {
  username: "",
  email: "",
};

export type StateFormUserInfo = {
  success: boolean;
  state: UserInfoInterface;
  errors?: {
    username?: string[];
    email?: string[];
    other?: string[];
  };
  mesage?: string;
};

/* UPDATE PASSWORD USER */

export type UpdatePassword = {
  currentPassword: string;
  newPassword: string;
};

export type StateFormUpdatePassword = {
  success: boolean;
  state: UpdatePassword;
  errors?: {
    currentPassword?: string[];
    newPassword?: string[];
    other?: string[];
  };
  message?: string;
};

/* DELETE USER */

export type DeleteUser = {
  password: string;
};

export type StateFormDeleteUser = {
  success: boolean;
  state: DeleteUser;
  errors?: {
    password?: string[];
    other?: string[];
  };
  message?: string;
};
