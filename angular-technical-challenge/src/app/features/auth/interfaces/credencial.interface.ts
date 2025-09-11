import {User} from "./user.interface";

export interface CredencialLogin {
  email: string;
  senha: string;
}

export interface VerifyUserResponse {
  success: boolean;
  user: User | null;
}
