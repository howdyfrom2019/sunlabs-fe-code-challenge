import Head from "next/head";
import { useState } from "react";
import FilterableDropdown, {
  SelectedItem,
} from "~/components/widget/filterable-dropdown";
import {
  createDropdownOptions,
  sortDropdownOptions,
} from "~/lib/utils/ticker-util";
import { Items } from "~/pages/api/getItems";

interface SelectorSectionProps {
  items: Items;
}

export default function SelectorSection({ items }: SelectorSectionProps) {
  const [selectedItem, setSelectedItem] = useState<SelectedItem | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const options = sortDropdownOptions(createDropdownOptions(items));

  return (
    <>
      <Head>
        <title>{selectedItem?.label ?? "Currency Selector"}</title>
        <meta
          name="description"
          content={`Interactive currency selector with real-time filtering. Built with Next.js and TypeScript for Sunlabs frontend interview. Selected item: ${
            selectedItem?.label ?? "N/A"
          }. Input value: ${inputValue}. Dropdown open: ${isDropdownOpen}. Filtered options count: ${
            options.filter((option) =>
              option.label.toLowerCase().includes(inputValue.toLowerCase())
            ).length
          } / ${options.length}`}
        />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <FilterableDropdown
          options={options}
          inputValue={inputValue}
          selectedItem={selectedItem}
          onSelectedItemChange={setSelectedItem}
          onInputChange={setInputValue}
          onDropdownOpenChange={setIsDropdownOpen}
        />

        <div className="mt-6 space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">
            State and Event Results
          </h3>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {/* Selected Item */}
            <div className="rounded-lg border border-gray-200 p-3">
              <h4 className="mb-2 font-bold text-gray-600">Selected Item</h4>
              <div className="space-y-1">
                <div className="text-sm text-gray-800">
                  <span className="font-medium">Label:</span>{" "}
                  {selectedItem?.label ?? "N/A"}
                </div>
                <div className="text-sm text-gray-800">
                  <span className="font-medium">Value:</span>{" "}
                  {selectedItem?.value ?? "N/A"}
                </div>
                <div className="text-sm text-gray-800">
                  <span className="font-medium">Ticker:</span>{" "}
                  {selectedItem?.value ?? "N/A"}
                </div>
                <div className="text-sm text-gray-800">
                  <span className="font-medium">Symbol:</span>{" "}
                  {selectedItem?.data && "symbol" in selectedItem.data
                    ? String(selectedItem?.data?.symbol)
                    : "N/A"}
                </div>
                <p className="text-sm text-gray-800">
                  <span className="font-medium">Crypto:</span>{" "}
                  {selectedItem?.data?.crypto ? "Yes" : "No"}
                </p>
                <div className="text-sm text-gray-800">
                  <span className="font-medium">Last:</span>{" "}
                  {selectedItem?.data &&
                  "last" in selectedItem.data &&
                  selectedItem.data.last
                    ? "Yes"
                    : "No"}
                </div>
              </div>
            </div>

            {/* Input Value */}
            <div className="rounded-lg border border-gray-200 p-3">
              <h4 className="mb-2 font-bold text-gray-600">Input Value</h4>
              <div className="flex items-center gap-1 text-sm text-gray-800">
                <span className="font-medium">Current input:</span> "
                {inputValue || "Empty"}"
              </div>
            </div>

            {/* Dropdown State */}
            <div className="rounded-lg border border-gray-200 p-3">
              <h4 className="mb-2 font-bold text-gray-600">Dropdown State</h4>
              <div className="flex items-center gap-1 text-sm text-gray-800">
                <span className="font-medium">Is open:</span>
                <span
                  className={`ml-2 rounded px-2 py-1 text-xs font-medium ${
                    isDropdownOpen
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {isDropdownOpen ? "Open" : "Closed"}
                </span>
              </div>
            </div>

            {/* Filtered Options Count */}
            <div className="rounded-lg border border-gray-200 p-3">
              <h4 className="mb-2 font-bold text-gray-600">Filtered Options</h4>
              <div className="flex items-center gap-1 text-sm text-gray-800">
                <span className="font-medium">Available options:</span>{" "}
                <p>
                  {
                    options.filter((option) =>
                      option.label
                        .toLowerCase()
                        .includes(inputValue.toLowerCase())
                    ).length
                  }{" "}
                  / {options.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
