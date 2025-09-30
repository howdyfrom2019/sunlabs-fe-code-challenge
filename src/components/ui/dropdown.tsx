import { forwardRef } from "react";
import { cn } from "~/lib/utils/tailwind-util";

export type Option<T = unknown> = {
  label: string;
  value: number | string;
  data: T;
};

interface Props<T = unknown> {
  isOpen: boolean;
  options: Option<T>[];
  onOptionClick: (option: Option<T>) => void;
  selectedItem: Option<T> | null;
  value: number | string;
  highlightedIndex?: number;
  optionRefs?: React.RefObject<HTMLButtonElement[]>;
}

const Dropdown = forwardRef<HTMLDivElement, Props<any>>(
  (
    {
      isOpen,
      options,
      onOptionClick,
      selectedItem,
      value,
      highlightedIndex,
      optionRefs,
    },
    ref
  ) => {
    if (!isOpen) return null;

    return (
      <div
        className="absolute z-10 mt-1 max-h-[172px] w-full overflow-y-auto rounded-xl border border-tran-gray/[0.16] bg-white p-2 shadow-dropdown-box"
        ref={ref}
      >
        {options.length > 0 ? (
          options.map((option, i) => (
            <button
              className={cn([
                "w-full px-3.5 py-1.5 text-left text-gray-800 transition-colors",
                highlightedIndex === i && "bg-tran-gray/[0.08]",
                selectedItem?.value === option.value &&
                  "bg-tran-gray/[0.12] text-gray-800/80",
              ])}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onOptionClick(option);
              }}
              key={`${option.label}-${i}`}
              ref={
                optionRefs?.current
                  ? (el) => {
                      if (optionRefs.current) {
                        optionRefs.current[i] = el as HTMLButtonElement;
                      }
                    }
                  : undefined
              }
            >
              {option.label}
            </button>
          ))
        ) : (
          <p className="px-4 py-8 text-center text-gray-600">
            No results found for "{value}"
          </p>
        )}
      </div>
    );
  }
);

Dropdown.displayName = "Dropdown";

export default Dropdown;
