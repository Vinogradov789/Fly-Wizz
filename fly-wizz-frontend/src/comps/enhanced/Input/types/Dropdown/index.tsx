import React, {
  useRef,
  useState,
  useEffect,
  ChangeEvent,
} from "react";

import { ScrollDiv } from "comps";
import { useStateControl } from "hooks";

import * as Utils from "utils";
import * as Styled from "./styled";

export interface DropdownOption {
  label: string
  value: string
}

export interface DropdownTypeProps {
  options: DropdownOption[]

  value?: string
  filters?: boolean
  placeholder?: string
  onChange?(value: string): void
}

export const DropdownType = ({
  options,
  onChange,
  placeholder,
  filters = false,
  value: initialValue = ""
}: DropdownTypeProps) => {
  const { setState } = useStateControl();

  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState(initialValue);
  const [filteredOptions, setFilteredOptions] = useState(options);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const newOptions = [...Array.isArray(options) ? options : []];

    if (!inputValue) setFilteredOptions(newOptions.slice(0, 40));

    const filtered = newOptions.filter(option =>
      option.label.toLowerCase().includes(inputValue.toLowerCase())
    );

    setFilteredOptions(filtered);
  }, [
    filters,
    options,
    inputValue
  ]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);

        const optionSelected = Array.isArray(options) && options.some(option => option.label === inputValue);

        if (!optionSelected && inputValue.length === 3) {
          onChange && onChange(inputValue);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [inputValue, options]);

  const handleInputFocus = () => setIsOpen(true);

  const handleOptionClick = (option: DropdownOption) => {
    setIsOpen(false);
    setInputValue(option.label);

    onChange && onChange(option.value);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setIsOpen(true);
    setInputValue(event.target.value);
    setState({ query: event.target.value });
  };


  const dropdownOptions = (filters ? filteredOptions : options) || [];
  const show = Boolean(isOpen && dropdownOptions.length)

  const height = dropdownOptions.length === 1
    ? Number(34).toString()
    : Utils.calculateHeight(dropdownOptions.length, 34, 133, 100);

  return (
    <Styled.DropdownContainer ref={containerRef}>
      <Styled.DropdownInput
        type="text"
        value={inputValue}
        placeholder={placeholder}
        onFocus={handleInputFocus}
        onChange={handleInputChange}
      />
      <Styled.DropdownList isOpen={show}>
        <ScrollDiv
          height={height}
          styles={Styled.ContainerStyles}
        >
          {dropdownOptions.map((option) => (
            <Styled.DropdownItem
              key={option.value}
              onClick={() => handleOptionClick(option)}
              className={option.value === initialValue ? "selected" : ""}
            >
              {option.label}
            </Styled.DropdownItem>
          ))}
        </ScrollDiv>
      </Styled.DropdownList>
    </Styled.DropdownContainer>
  );
};
