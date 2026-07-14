import { Calendar } from "@/components/ui/calendar";
import { useEffect, useState } from "react";
import useBookingStore from "@/store/booking-store";

const defaultSelected = {
  from: undefined,
  to: undefined,
};

const BookingCalender = () => {
  const [range, setRange] = useState(defaultSelected);

    useEffect(()=>{
        useBookingStore.setState({
            range,
        })
    },[range])

  return (
    <div>
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        className="rounded-md border"
      />
    </div>
  );
};
export default BookingCalender;
