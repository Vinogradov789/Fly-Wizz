import React from "react"

import * as Styled from "./styled";
import "react-datepicker/dist/react-datepicker.css";

export interface DatePickerTypeProps {
  placeholder?: string
  selected?: string | null
  onChange?(date: string | null): void
}

export const DatePickerType = ({
  onChange,
  selected,
  placeholder,
}: DatePickerTypeProps) => {
  const handleDateChange = (date: Date | null) => {
    if (!onChange || !date) return void 0;

    const day = date.getDate();
    const year = date.getFullYear();
    const month = date.getMonth() + 1;

    const clearDay = day.toString().length === 1 ? `0${day}` : day;
    const clearMonth = month.toString().length === 1 ? `0${month}` : month;

    onChange && onChange(`${year}-${clearMonth}-${clearDay}`);
  };

  return (
    <Styled.Container>
      {/* @ts-ignore */}
      <Styled.DatePickerInput
        onChange={handleDateChange}
        placeholderText={placeholder}
        selected={selected ? new Date(selected) : null}
      />
    </Styled.Container>
  );
};
