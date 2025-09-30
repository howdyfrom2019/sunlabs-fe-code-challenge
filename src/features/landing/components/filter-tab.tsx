import Link from "next/link";
import { useRouter } from "next/router";
import { cn } from "~/lib/utils/tailwind-util";
import { CryptoFilterEnum } from "~/types/crypto";

export default function FilterTab() {
  const router = useRouter();
  const cryptoFilter = router.query.crypto;

  return (
    <div className="mt-4 flex flex-col items-center justify-center gap-3 md:flex-row">
      <Link
        href={`/?crypto=${CryptoFilterEnum.ALL}`}
        className={cn([
          "p-2 px-4 text-white/30",
          (cryptoFilter === CryptoFilterEnum.ALL ||
            cryptoFilter === undefined) &&
            "text-white",
        ])}
      >
        All
      </Link>
      <Link
        href={`/?crypto=${CryptoFilterEnum.CRYPTO}`}
        className={cn([
          "p-2 px-4 text-white/30",
          cryptoFilter === CryptoFilterEnum.CRYPTO && "text-white",
        ])}
      >
        Crypto
      </Link>
      <Link
        href={`/?crypto=${CryptoFilterEnum.NONE_CRYPTO}`}
        className={cn([
          "p-2 px-4 text-white/30",
          cryptoFilter === CryptoFilterEnum.NONE_CRYPTO && "text-white",
        ])}
      >
        None Crypto
      </Link>
    </div>
  );
}
