import { useFieldsStore } from "../../../shared/apis/admin";

export const useSaveField = () =>{
    const createField = useFieldsStore ((state) = state.createField)

    const useSaveField = async (data) => {
        const formData = new FormData ();

        formData.append("fieldName", data.fieldName);
        formData.append("description", data.description);
        formData.append("fieldType", data.fieldType);
        formData.append("princePerHour", data.pricePerHour);
        formData.append("capacity", data.capacity);

        if(data.photo?.length > 0){
            formData.append("image", data.photo[0]);
        }

        await createField(formData);
    }

    return { saveField }
}