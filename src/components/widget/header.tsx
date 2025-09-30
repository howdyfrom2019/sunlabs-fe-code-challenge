import Image from "next/image";

export default function Header() {
  return (
    <header className="fixed inset-0 z-50 flex h-20 w-full items-center justify-between bg-gradient-to-r from-[#2e026d]/40 to-[#15162c]/40 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 py-4">
        <Image
          src="/favicon.ico"
          alt="Sunlabs Frontend Interview"
          width={24}
          height={24}
        />
        <h1 className="text-base font-bold text-white md:text-2xl">
          Sunlabs Frontend Interview
        </h1>
      </div>
    </header>
  );
}
