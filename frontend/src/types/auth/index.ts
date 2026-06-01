export interface AuthRequestVerificationCode {
  id: string,
  phone: string
}

export interface AuthRequestLogin {
  phone: string,
  phoneVerificationCode: string
}