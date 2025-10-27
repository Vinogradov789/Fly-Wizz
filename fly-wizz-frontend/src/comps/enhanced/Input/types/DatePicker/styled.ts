import styled from "styled-components";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export const Container = styled.div`
  .react-datepicker {
    font-family: "Roboto", sans-serif;
    border: none;
    box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
    z-index: 60;
    background-color: white;
    
    &__header{
     background-color: white;
    border-bottom: none;
    }

    &__day{
      color: #31425C;
    }
    &__current-month, &__day-name{
     color: #31425C;
      font-weight: bold;
    }
    &__day--selected, &__day--keyboard-selected {
     background-color: #31425C;
      color: white;
     border: none;
    }

    &__navigation {
    
    }

    &__navigation--previous {
      left: 10px;
      top: 10px;
      
    }

    &__navigation--next {
      right: 10px;
      top: 10px;
    }
    &__triangle{
     display: none;
    }

    &__month-container{
    
    }
  }
`;

export const DatePickerInput = styled(DatePicker)`
  width: 100% !important;
  border: none !important;
  outline: none !important;
  color: #31425C !important;
  cursor: pointer !important;
  font-size: 16px !important;
  font-weight: bold !important;
  background-color: transparent !important;

  &::placeholder {
    color: #B4B9C1 !important;
    font-size: 16px !important;
    font-weight: bold !important;
  }
`;
