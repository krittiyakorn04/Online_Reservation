import useCampingStore from "@/store/camping-store";
import { CardSingInButtons, CardSubmitButtons } from "./CardButtons";
import { useForm } from "react-hook-form";
import { useAuth, useUser } from "@clerk/clerk-react";
import { createNotify } from "@/utils/createAlert";

const FavoriteToggleButton = ({ campingId, isFavorite }) => {
    //Clerk
    const {getToken,isSignedIn} = useAuth()
  //Hook-Form
  const { handleSubmit, formState } = useForm();
  const { isSubmitting } = formState;
  //Zustand
  const actionAddorRemoveFavorite = useCampingStore(
    (state) => state.actionAddorRemoveFavorite
  );

  // const actionListCamping = useCampingStore((state)=> state.actionListCamping)

  const hdlSubmit = async() => {
    const token = await getToken()
    await new Promise ((resolve)=> setTimeout(resolve,1000))
    const res = await actionAddorRemoveFavorite(token,{
      campingId,
      isFavorite
    });
    if(res.success){
      createNotify('success',res.message)
    }else{
      createNotify('error',res.message)
    }
  };

  if(!isSignedIn){
    return <CardSingInButtons/>
  }
  return (
    <form onSubmit={handleSubmit(hdlSubmit)}>
      <CardSubmitButtons isPending={isSubmitting} 
      isFavorite={isFavorite}
      />
    </form>
  );
};
export default FavoriteToggleButton;
