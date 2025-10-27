import { If } from "react-if";
import { useMemo, useState } from "react";
import { toast } from "react-custom-alert";

import {
  AirIcon,
  ArrivedIcon,
  CalendarIcon,
  DepartureIcon,
  SearchButtonIcon,
} from "assets"

import {
  EnhancedInput,
  InputVariantType
} from "comps";

import { useAirports } from "hub";
import { useStateControl } from "hooks";
import { searchAirports } from "utils/search";

import * as Styled from "./styled";
import * as Constants from "constants/flights"

interface ISkyFiltersProps {
  refetch: Function
}

export const SkyFilters = ({ refetch }: ISkyFiltersProps) => {
  const { state, setState } = useStateControl();

  const { data: airports = { data: [] } } = useAirports();

  const [airlineCode, setAirlineCode] = useState<string>("");
  const [arrivalCode, setArrivalCode] = useState<string>("");
  const [departureCode, setDepartureCode] = useState<string>("");
  const [arrivalDate, setArrivalDate] = useState<string | null>(null);

  const airportsOptions = useMemo(() => {
    const searchList = searchAirports(airports.data, state.query);

    return searchList.reduce((acc: any[], airport) => {
      if (!airport.iata) return acc;

      return [
        ...acc,
        {
          value: airport.iata,
          label: `${airport.iata} / ${airport.name}`,
        }
      ];
    }, []);
  }, [
    state.query,
    airports.data,
  ]);

  const handleSearchClick = () => {
    if (!departureCode) return toast.error(Constants.ErrorsFiltersMap.departureCode);
    if (!arrivalCode) return toast.error(Constants.ErrorsFiltersMap.arrivalDate);
    if (!arrivalDate) return toast.error(Constants.ErrorsFiltersMap.arrivalDate);
    if (!airlineCode) return toast.error(Constants.ErrorsFiltersMap.airlineCode);

    refetch();
  };

  const handleArrivalCodeChange = (arrivalCode: string) => {
    setArrivalCode(arrivalCode);
    setState({ arrivalCode, query: "" });
  };

  const handleDepartureCodeChange = (departureCode: string) => {
    setDepartureCode(departureCode);
    setState({ departureCode, query: "" });
  };

  const handleAirlineCodeChange = (airlineCode: string) => {
    setState({ airlineCode });
    setAirlineCode(airlineCode);
  };

  const handleArrivalDateChange = (arrivalDate: string) => {
    setState({ arrivalDate });
    setArrivalDate(arrivalDate);
  };

  const isSearchReady = Boolean(departureCode
    && arrivalCode
    && airlineCode
    && arrivalDate
  );

  return (
    <Styled.RelativeContainer>
      <Styled.Container>
        <Styled.InputWrapper>
          <EnhancedInput
            label="From"
            filters={false}
            path="departureCode"
            placeholder="Country"
            icon={DepartureIcon}
            value={departureCode}
            options={airportsOptions}
            style={Styled.InputStyles}
            type={InputVariantType.DROPDOWN}
            onChange={handleDepartureCodeChange}
          />
        </Styled.InputWrapper>

        <Styled.InputWrapper>
          <EnhancedInput
            label="To"
            filters={false}
            path="arrivalCode"
            placeholder="Country"
            icon={ArrivedIcon}
            value={arrivalCode}
            options={airportsOptions}
            style={Styled.InputStyles}
            type={InputVariantType.DROPDOWN}
            onChange={handleArrivalCodeChange}
          />
        </Styled.InputWrapper>

        <Styled.InputWrapper>
          <EnhancedInput
            path="arrivalDate"
            label="Arrival Date"
            placeholder="Click me"
            icon={CalendarIcon}
            selected={arrivalDate}
            style={Styled.InputStyles}
            type={InputVariantType.DATEPICKER}
            onChange={handleArrivalDateChange}
          />
        </Styled.InputWrapper>

        <Styled.InputWrapper>
          <EnhancedInput
            label="Airline"
            path="airlineCode"
            placeholder="Click me"
            icon={AirIcon}
            value={airlineCode}
            style={Styled.InputStyles}
            type={InputVariantType.DROPDOWN}
            onChange={handleAirlineCodeChange}
            options={Constants.AirlinesOptions}
          />
        </Styled.InputWrapper>
      </Styled.Container>
      <Styled.CenteredCircleButton 
         title="Search"
         disabled={!isSearchReady}
         onClick={handleSearchClick}
      >
        {SearchButtonIcon}
      </Styled.CenteredCircleButton>
    </Styled.RelativeContainer>
  );
};
