export enum CryptoFilterEnum {
  ALL = "ALL",
  CRYPTO = "CRYPTO",
  NONE_CRYPTO = "NONE_CRYPTO",
}

export type CryptoFilter = keyof typeof CryptoFilterEnum;
