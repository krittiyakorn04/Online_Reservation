import { readCamping } from "@/api/camping";
import BookingContainer from "@/components/booking/BookingContainer";
import Breadcrums from "@/components/campings/Breadcrums";
import Description from "@/components/campings/Description";
import ImageContainer from "@/components/campings/ImageContainer";
import Mainmap from "@/components/map/Mainmap";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

const CampingDetail = () => {
  const [camping, setCamping] = useState([]);

  const { id } = useParams();

  useEffect(() => {
    fethCampingDetail(id);
  }, []);

  const fethCampingDetail = async (id) => {
    try {
      const res = await readCamping(id);
      setCamping(res.data.result);
    } catch (error) {
      console.log(error);
    }
  };
  console.log(camping);

  return (
    <div>
      {/* Breadcrums */}
      <Breadcrums name={camping.title} />
      {/* Header */}
      <header className="flex items-center justify-between mt-2">
        <h1 className="text-4xl font-bold">{camping.title}</h1>
        <div className="flex gap-2">
          <p>Share</p>
          <p>Favorite</p>
        </div>
      </header>
      {/* Image */}
      <ImageContainer image={camping.secure_url} name={camping.name} />
      {/* Description & map */}
      
      <section className="lg:grid lg:grid-cols-12 gap-x-12 mt-12">
      <div className="lg:col-span-8">
        <Description text={camping.description} />
        {
            camping.lat && <Mainmap Location={[camping.lat, camping.lng]}/>
        }
      </div>
      {/* calender */}
      <div className="lg:col-span-4 flex flex-col items-center">
        <BookingContainer 
        campingId={camping.id}
        price={camping.price}
        bookings={[]}
        />
      </div>
      </section>
    
    </div>
  );
};
export default CampingDetail;
