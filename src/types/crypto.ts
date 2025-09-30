export enum CryptoFilterEnum {
  ALL = "ALL",
  CRYPTO = "CRYPTO",
  FIAT = "FIAT",
}

export type CryptoFilter = keyof typeof CryptoFilterEnum;
