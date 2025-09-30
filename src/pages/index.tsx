import nextService from "~/service/client";
import type { Items } from "./api/getItems";
import FilterableDropdown from "~/components/widget/filterable-dropdown";

export const getServerSideProps = async () => {
  const { data } = await nextService.get<{ items: Items }>("/api/getItems");
  return { props: { items: data.items } };
};

export default function Home({ items }: { items: Items }) {
  console.log(items);
  const options = Object.values(items).map((item) => ({
    label: item.name,
    value: item.ticker,
    data: item,
  }));
  console.log(options);
  return (
    <>
      <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#2e026d] to-[#15162c]">
        <div className="container flex flex-col items-center justify-center gap-12 px-4 py-16 ">
          <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-[5rem]">
            Sunlabs Frontend Interview
          </h1>
          <div className="h-96 w-96 bg-white">
            <FilterableDropdown
              options={options}
              selectedItem={null}
              onSelectedItemChange={() => {}}
              onInputChange={() => {}}
              onDropdownOpenChange={() => {}}
            />
          </div>
        </div>
      </main>
    </>
  );
}
