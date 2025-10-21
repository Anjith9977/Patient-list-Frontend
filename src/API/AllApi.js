import commonApi from "./commonApi";

const Baseurl="https://patient-list-backend.onrender.com/patients"

export const getPatient= async ()=>{
    return await commonApi('GET',Baseurl,{})
}

export const deleteApi=async(id)=>{
    return await commonApi('DELETE',`${Baseurl}/${id}`,{})
}

export const postApi=async(data)=>{
   return await commonApi('POST',Baseurl,data)
}

export const editApi=async(id,data)=>{
   return await commonApi('PUT',`${Baseurl}/${id}`,data)
}

export const getEditPatient= async (id)=>{
    return await commonApi('GET',`${Baseurl}/${id}`,{})
}