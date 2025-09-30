import { useEffect, useRef, useState } from "react";
import { useDebounce } from "~/lib/hooks/use-debounce";
import Dropdown, { Option } from "~/components/ui/dropdown";
import { Items, TickerKeys } from "~/pages/api/getItems";
import { Input } from "../ui/input";

export type SelectedItem = Option<Omit<Items[TickerKeys], "ticker" | "name">>;

interface Props {
  options: Option<Omit<Items[TickerKeys], "ticker" | "name">>[];
  inputValue: string;
  selectedItem: SelectedItem | null;
  onSelectedItemChange?: (item: SelectedItem | null) => void;
  onInputChange?: (value: string) => void;
  onDropdownOpenChange?: (open: boolean) => void;
}

const FilterableDropdown = ({
  options,
  inputValue,
  selectedItem = null,
  onSelectedItemChange,
  onInputChange,
  onDropdownOpenChange,
}: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<HTMLButtonElement[]>([]);

  const debouncedInputValue = useDebounce(inputValue);
  const filteredOptions = options.filter((option) =>
    option.label
      .toLowerCase()
      .includes(debouncedInputValue.toString().toLowerCase())
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onInputChange?.(e.target.value);
    setIsOpen(true);
    setHighlightedIndex(-1);
    onSelectedItemChange?.(null);
    onInputChange?.(e.target.value);
  };

  const handleInputFocus = () => {
    setIsOpen(true);
    onDropdownOpenChange?.(true);
  };

  const handleOptionClick = (option: SelectedItem) => {
    onSelectedItemChange?.(option);
    onInputChange?.(option.label);
    setIsOpen(false);
    setHighlightedIndex(-1);
    onDropdownOpenChange?.(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      setIsOpen(true);
      setHighlightedIndex(0);
      e.preventDefault();
      return;
    }

    if (!isOpen) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < filteredOptions.length - 1 ? prev + 1 : prev
        );
        break;

      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : 0));
        break;

      case "Enter":
        e.preventDefault();
        if (highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
          handleOptionClick(filteredOptions[highlightedIndex]);
        }
        break;

      case "Escape":
        e.preventDefault();
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;

      default:
        break;
    }
  };

  const scrollToHighlightedIndex = () => {
    if (highlightedIndex < 0 || !optionRefs.current[highlightedIndex]) return;
    optionRefs.current[highlightedIndex].scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  useEffect(() => {
    if (highlightedIndex < 0 || !optionRefs.current[highlightedIndex]) return;
    scrollToHighlightedIndex();
  }, [highlightedIndex]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        !inputRef.current?.contains(e.target as Node)
      ) {
        setIsOpen(false);
        onDropdownOpenChange?.(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onDropdownOpenChange]);

  return (
    <div className="relative w-[220px]">
      <Input
        placeholder="Select a Currency"
        value={inputValue}
        onChange={handleInputChange}
        onFocus={handleInputFocus}
        onKeyDown={handleKeyDown}
        ref={inputRef}
      />
      <Dropdown
        isOpen={isOpen}
        options={filteredOptions}
        onOptionClick={handleOptionClick}
        selectedItem={selectedItem}
        highlightedIndex={highlightedIndex}
        value={inputValue}
        ref={dropdownRef}
        optionRefs={optionRefs}
      />
    </div>
  );
};

export default FilterableDropdown;
