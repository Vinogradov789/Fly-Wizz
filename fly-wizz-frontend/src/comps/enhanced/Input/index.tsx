import React, {
  ReactNode,
  CSSProperties
} from "react";

import { If } from "react-if";
import * as Styled from "./styled";

import { TextType, TextTypeProps } from "./types/Base";
import { DropdownType, DropdownTypeProps } from "./types/Dropdown";
import { DatePickerType, DatePickerTypeProps, } from "./types/DatePicker";

interface BaseInputProps {
  path: string
  value?: string
  selected?: any
  icon?: ReactNode
  label?: string
  placeholder?: string
  style?: CSSProperties
  type: InputVariantType
}

export enum InputVariantType {
  TEXT = "text",
  DROPDOWN = "dropdown",
  DATEPICKER = "datepicker",
}

type InputProps = BaseInputProps & (
  | (TextTypeProps & { type: InputVariantType.TEXT })
  | (DropdownTypeProps & { type: InputVariantType.DROPDOWN })
  | (DatePickerTypeProps & { type: InputVariantType.DATEPICKER })
);

export const EnhancedInput: React.FC<InputProps> = ({
  path,
  icon,
  type,
  style,
  label,
  placeholder,
  ...props
}) => {
  return (
    <Styled.BaseContainer style={style}>
      <Styled.DetailsContainer>
        <If condition={Boolean(label)}>
          <Styled.LabelContainer>{label}</Styled.LabelContainer>
        </If>
      </Styled.DetailsContainer>
      <Styled.InputContainer>
        <If condition={Boolean(icon)}>
          <Styled.IconContainer>{icon}</Styled.IconContainer>
        </If>
        <If condition={InputVariantType.TEXT === type}>
          <TextType placeholder={placeholder} {...(props as TextTypeProps)} />
        </If>
        <If condition={InputVariantType.DROPDOWN === type}>
          <DropdownType placeholder={placeholder} {...(props as DropdownTypeProps)} />
        </If>
        <If condition={InputVariantType.DATEPICKER === type}>
          <DatePickerType placeholder={placeholder} {...(props as DatePickerTypeProps)} />
        </If>
      </Styled.InputContainer>
    </Styled.BaseContainer>
  );
};
