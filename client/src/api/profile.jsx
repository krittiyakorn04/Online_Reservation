import axios from "axios";

//รับพารามิเตอร์
export const createProfile = async(token, data) => {
  console.log("func cerate profile", token, data);
  return await axios.post("http://localhost:5000/api/profile", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
