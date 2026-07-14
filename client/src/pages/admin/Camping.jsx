import FormInputs from "@/components/Form/forminputs";
import TextAreaInput from "@/components/Form/TextAreaInput";
import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { campingSchema } from "@/utils/schemas";
import Buttons from "@/components/Form/Buttons";
import CategoryInput from "@/components/Form/categoryInput";
import Mainmap from "@/components/map/Mainmap";
import { createCamping } from "@/api/camping";

import { useAuth } from "@clerk/clerk-react";
import FormUploadImage from "@/components/Form/FormUploadImage";
import { createAlert } from "@/utils/createAlert";

const Camping = () => {
  const { getToken, userId } = useAuth();

  const { register, handleSubmit, formState, setValue, reset } = useForm({
    resolver: zodResolver(campingSchema),
  });

  const { errors, isSubmitting } = formState;

  console.log(isSubmitting);
  const hdlsubmit = async (data) => {
    // await new Promise((resolve) => setTimeout(resolve, 1000));
    const token = await getToken();
    console.log(data);
    createCamping(token, data)
      .then((res) => {
        console.log(res.data);
        reset()
        createAlert('success','Create Landmark Success')
      })
      .catch((err) => {
        console.log(err);
        createAlert('error',err.message)
      });
  };

  return (
    <section>
      <h1 className="capitalize text-2xl font-semibold mb-4">Create camping</h1>
      <div className="border p-8 rounded-md">
        <form onSubmit={handleSubmit(hdlsubmit)}>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <FormInputs
              register={register}
              name="title"
              type="text"
              placeholder="Input your Title"
              errors={errors}
            />

            <FormInputs
              register={register}
              name="price"
              type="number"
              placeholder="Input your Title Price"
              errors={errors}
            />

            <TextAreaInput
              register={register}
              name="description"
              type="text"
              placeholder=" Input your Title Description"
              errors={errors}
            />
            <div>
              <CategoryInput
                name="category"
                register={register}
                setValue={setValue}
              />

              <FormUploadImage 
              setValue={setValue}

              />
            </div>
          </div>

          <Mainmap 
          register={register} 
          setValue={setValue} />

          <Buttons 
          text="cerate camping" 
          isPanding={isSubmitting} />
        </form>
      </div>
    </section>
  );
};
export default Camping;
