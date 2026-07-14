import { listAllReservationsData } from "@/api/admin";
import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatNumber, formatDate } from "@/utils/formats";
import ReservationsContainer from "@/components/admin/ReservationsContainer";

const MyReservations = () => {
  const [reservations, setReservations] = useState([]);
  const { getToken } = useAuth();

  useEffect(() => {
    fetchBooking();
  }, []);

  const fetchBooking = async () => {
    const token = await getToken();
    try {
      const res = await listAllReservationsData(token);
      console.log(res.data)
      setReservations(res.data.result);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <ReservationsContainer />

      {/* Total */}
      <div className="mt-8"> 
        <h1>
          Total Reservations : {reservations.length}
        </h1>
        <Table>
          <TableCaption>A list of your recent invoices.</TableCaption>

          <TableHeader>
            <TableRow>
              <TableHead>รหัสการจอง</TableHead>
              <TableHead>ชื่อ</TableHead>
              <TableHead>จำนวนคืน</TableHead>
              <TableHead>ราคารวม</TableHead>
              <TableHead>Check In</TableHead>
              <TableHead>Check Out</TableHead>
              {/* <TableHead>Invoice</TableHead> */}
            </TableRow>
          </TableHeader>

          <TableBody>
            {reservations?.map((item) => {
              const { id, total, totalNights, checkIn, checkOut } = item;
              const { title } = item.landmark;
              return (
                <TableRow key={id}>
                  <TableCell>{id}</TableCell>
                  <TableCell>{title}</TableCell>
                  <TableCell>{totalNights}</TableCell>
                  <TableCell>{formatNumber(total)}</TableCell>
                  <TableCell>{formatDate(checkIn)}</TableCell>
                  <TableCell>{formatDate(checkOut)}</TableCell>
                  {/* <TableCell></TableCell> */}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
export default MyReservations;
