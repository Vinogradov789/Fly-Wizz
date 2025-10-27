import React from "react";

import * as Styled from "./styled";

export interface TextTypeProps {
  value?: string
  placeholder?: string
  onChange?(value: string): void
}

export const TextType = ({
  onChange,
  placeholder,
  value = "",
}: TextTypeProps) => {
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => onChange && onChange(event.target.value);

  return (
    <Styled.TextInput
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={handleInputChange}
    />
  );
};
