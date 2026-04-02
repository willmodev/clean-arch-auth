export interface UserOutputDto {
    id: string;
    email: string;
    role: string;
}

export interface LoginUserInputDto {
    email: string;
    password: string;
}

export interface LoginUserOutputDto {
    accessToken: string;
    refreshToken: string;
    user: UserOutputDto;
}

export interface RefreshTokenInputDto {
    refreshToken: string;
}

export interface RefreshTokenOutputDto {
    accessToken: string;
}

export interface RequestPasswordResetInputDto {
    email: string;
}

export interface RequestPasswordResetOutputDto {
    message: string;
}

export interface ResetPasswordInputDto {
    token: string;
    newPassword: string;
}

export interface ResetPasswordOutputDto {
    message: string;
}
