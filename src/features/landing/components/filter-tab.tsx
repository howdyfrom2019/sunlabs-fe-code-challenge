import Link from "next/link";
import { useRouter } from "next/router";
import { cn } from "~/lib/utils/tailwind-util";
import { CryptoFilterEnum } from "~/types/crypto";

export default function FilterTab() {
  const router = useRouter();
  const cryptoFilter = router.query.filter;

  return (
    <div className="my-4 flex items-center justify-center gap-3">
      <Link
        href={`/?filter=${CryptoFilterEnum.ALL}`}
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
        href={`/?filter=${CryptoFilterEnum.CRYPTO}`}
        className={cn([
          "p-2 px-4 text-white/30",
          cryptoFilter === CryptoFilterEnum.CRYPTO && "text-white",
        ])}
      >
        Crypto
      </Link>
      <Link
        href={`/?filter=${CryptoFilterEnum.FIAT}`}
        className={cn([
          "p-2 px-4 text-white/30",
          cryptoFilter === CryptoFilterEnum.FIAT && "text-white",
        ])}
      >
        Non-Crypto
      </Link>
    </div>
  );
}
