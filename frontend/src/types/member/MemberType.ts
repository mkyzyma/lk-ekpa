export interface Member {
  id: number,
  displayName: string,
  firstName: string,
  joinDate: string,
  phone: string,
  __deposits__: Deposit[],
  __guaranties__: Guarantee[],
  __has_guaranties__: boolean,
  __loans__: Loan[],
  __notifications__: any[],
  acceptNotifications: any[]
}

export interface Deposit {
  amount: string,
  calculationDate: string,
  calculationSum: string,
  contractNumber: any,
  createdAt: string,
  description: string,
  expiredAt: null | string | number,
  id: number,
  interestRate: number,
  __has_shares__: boolean,
  __shares__: any[]
}
interface Guarantee {
  amount: number,
  calcType: number,
  contractNumber: number,
  createdAt: string,
  dateOfLoanCurrent: string,
  delay: number
  description: string,
  duration: number
  expirationDate: string
  expiredAt: any,
  graceEndDate: any,
  graceId: any
  graceRate: any
  id: number
  interestRate: number
  paymentDate: string
  paymentDebtMain: number
  paymentDebtPercent: number
  paymentMain: number,
  paymentPercent: number,
  remains: number,
  __has_member__: boolean,
  __member__: GuarantorMember
}

interface GuarantorMember {
  id: number,
  displayName: string,
  firstName: string,
}

export interface Loan {
  amount: number,
  calcType: number,
  contractNumber: number,
  createdAt: string,
  dateOfLoanCurrent: string,
  delay: number
  description: string,
  duration: number
  expirationDate: string
  expiredAt: any,
  graceEndDate: any,
  graceId: any
  graceRate: any
  id: number
  interestRate: number,
  paymentDate: string,
  paymentDebtMain: number,
  paymentDebtPercent: number,
  paymentMain: number,
  paymentPercent: number,
  remains: number,
  __guarantors__: GuarantorMember[],
  __has_guarantors__: boolean,
  __has_member__: boolean,
  __has_pledges__: boolean,
  __has_shares__: boolean,
  __member__: GuarantorMember,
  __pledges__: any[]
  __shares__: any[]
}