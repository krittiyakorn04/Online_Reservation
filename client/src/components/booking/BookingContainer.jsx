import { useEffect } from "react"
import BookingCalender from "./BookingCalender"
import useBookingStore from "@/store/booking-store"
import BookingForm from "./BookingForm"

const BookingContainer = ({campingId,price,bookings}) => {
    // console.log(campingId,price,bookings)

    useEffect(()=>{
        useBookingStore.setState({
            campingId,
            price,
            bookings,
        })
    },[campingId])

  return (
    <div className="flex flex-col mb-8">
        <BookingCalender/>
        <BookingForm/>
    </div>
    
  )
}
export default BookingContainer