import { GetServerSideProps } from "next";
import nextService from "~/service/client";
import type { Items } from "~/pages/api/getItems";
import BasicLayout from "~/components/layout/basic-layout";
import SelectorSection from "~/features/landing/components/selector-section";
import { CryptoFilter, CryptoFilterEnum } from "~/types/crypto";
import FilterTab from "~/features/landing/components/filter-tab";

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { filter: filterQuery } = context.query;
  const filter: string =
    (typeof filterQuery === "string" && filterQuery) || CryptoFilterEnum.ALL;
  const { data } = await nextService.get<{ items: Items }>("/api/getItems", {
    params: { filter },
  });

  return {
    props: {
      items: data.items,
      cryptoFilter: filter,
    },
  };
};

interface HomeProps {
  items: Items;
}

export default function Home({ items }: HomeProps) {
  return (
    <BasicLayout>
      <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#2e026d] to-[#15162c]">
        <div className="flex w-full flex-col items-center justify-center gap-3 px-4 py-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Currency Selector
            </h2>
            <p className="mt-4 text-lg text-white/90 sm:text-xl">
              Select a currency from the dropdown below
            </p>
          </div>
          <FilterTab />
          <SelectorSection items={items} />
        </div>
      </main>
    </BasicLayout>
  );
}
