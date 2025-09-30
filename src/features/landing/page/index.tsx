import { GetServerSideProps } from "next";
import nextService from "~/service/client";
import type { Items } from "~/pages/api/getItems";
import BasicLayout from "~/components/layout/basic-layout";
import SelectorSection from "~/features/landing/components/selector-section";
import { CryptoFilter, CryptoFilterEnum } from "~/types/crypto";
import FilterTab from "~/features/landing/components/filter-tab";

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { crypto: cryptoQuery } = context.query;
  const crypto: string =
    (typeof cryptoQuery === "string" && cryptoQuery) || CryptoFilterEnum.ALL;
  const { data } = await nextService.get<{ items: Items }>("/api/getItems", {
    params: { crypto },
  });

  return {
    props: {
      items: data.items,
      cryptoFilter: crypto,
    },
  };
};

interface HomeProps {
  items: Items;
  cryptoFilter: CryptoFilter;
}

export default function Home({ items, cryptoFilter }: HomeProps) {
  console.log("cryptoFilter", cryptoFilter);
  return (
    <BasicLayout>
      <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#2e026d] to-[#15162c]">
        <div className="flex flex-col items-center justify-center gap-8 px-4 py-8 sm:gap-12 sm:py-16">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Currency Selector
            </h2>
            <p className="mt-4 text-lg text-white/90 sm:text-xl">
              Select a currency from the dropdown below
            </p>
            <FilterTab />
          </div>
          <SelectorSection items={items} />
        </div>
      </main>
    </BasicLayout>
  );
}
