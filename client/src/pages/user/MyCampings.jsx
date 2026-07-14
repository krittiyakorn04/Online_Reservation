import { listMyCampings } from "@/api/admin";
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
import BookingPDF from "@/components/booking/BookingPDF";

const MyCampings = () => {
  const [campings, setCampings] = useState([]);
  const { getToken } = useAuth();

  useEffect(() => {
    fetchBooking();
  }, []);

  const fetchBooking = async () => {
    const token = await getToken();
    try {
      const res = await listMyCampings(token);
      setCampings(res.data.result);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
        <h1>
            Totals Camping : {campings.length}
        </h1>
      <Table>
        <TableCaption>A list of your recent invoices.</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead>รหัสการจอง</TableHead>
            <TableHead>ชื่อ</TableHead>
            <TableHead>ราคา/คืน</TableHead>
            {/* <TableHead>ราคารวม</TableHead>
            <TableHead>Check In</TableHead>
            <TableHead>Check Out</TableHead>
            <TableHead>Invoice</TableHead> */}
          </TableRow>
        </TableHeader>

        <TableBody>
          {campings?.map((item) => {
            const {id,title,price} = item
            // const {title} = item.landmark
            return (
              <TableRow key={id}>
                <TableCell>{id}</TableCell>
                <TableCell>{title}</TableCell>
                <TableCell>{price}</TableCell>
                {/* <TableCell>{formatNumber(total)}</TableCell>
                <TableCell>
                  {formatDate(checkIn)}
                  </TableCell>
                <TableCell>{formatDate(checkOut)}</TableCell>
                <TableCell> 
                  <BookingPDF booking={item}/> 
                </TableCell> */}
              </TableRow>
            );
          })}


        </TableBody>
      </Table>
    </div>
  );
};
export default MyCampings;
