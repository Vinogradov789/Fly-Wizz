interface IFlightDate {
  time: string
  date: string
}

interface IFormattedFlightDates {
  arrival: IFlightDate
  departure: IFlightDate
}

interface IFlightDates {
  scheduledArrivalDate: Date
  scheduledDepartureDate: Date
}

export const formatFlightTimesAndDates = (dates: IFlightDates): IFormattedFlightDates => {
  const formatDate = (date: Date) => {
    const time = date.toLocaleTimeString("en-GB", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
    });

    const dateString = date.toLocaleDateString('en-GB', {
      day: "numeric",
      month: "short",
      weekday: "short"
    });

    const [weekday, day, month] = dateString.split(" ");

    return { time, date: `${weekday} ${day} ${month}` };
  };

  return {
    arrival: formatDate(dates.scheduledArrivalDate),
    departure: formatDate(dates.scheduledDepartureDate),
  };
};
