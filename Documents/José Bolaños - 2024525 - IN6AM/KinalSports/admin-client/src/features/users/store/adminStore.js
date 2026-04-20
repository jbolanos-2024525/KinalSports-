import { create } from "zustand";
import {
    getFields as getFieldsRequest,
    createField as createFieldRequest,
    updateField as updateFieldRequest,
    deleteField as deleteFieldRequest,
    deleteField
} from "../../../shared/apis";
import { loadESLint } from "eslint";
 
export const useFieldsStore = create((set) => ({
    fields: [],
    loading: false,
    error: null,
 
    getFields: async () =>{
        try{
            set({loading: true, error: null})
            const response = await getFieldsRequest();
 
            set({
                fields: response.data.data,
                loading: false,
            })
        }catch(err){
            set({
                error: err.response?.data?.message || "Error al listar canchas",
            })
        }
    },
 
    createField: async (formData) => {
        try{
            set({loading: true, error: null})
 
            const response = await createFieldRequest(formData);
 
            set({
                fields: [response.data.data, ...get().fields()],
                loading: false,
            })
        }catch(err){
            set({
                loading: false,
                error: err.response?.data?.message || "Error al crear la concha",
            })
        }
    },
 
    updateField: async (Id, formData) =>{
        try{
            set({loading: true, error: null});
            const response = await updateFieldRequest(Id, formData);
            set({
                fields: get().fields.map((field) =>
                    field.id === id ? response.data.data : field,
                ),
                loading: false,
            })
        }catch(err){
            set({
                loading: false,
                error : err. response?.data?.message || "Error no se encuentra la cancha",
            })
           
        }
    },
 
    deleteField: async (id) =>{
            try{
                set({loading: true, error: null });
                await deleteFieldRequest(id);
                set({
                    fields: get().fields.filter((field) => field._id !== id),
                    loading: false,
                })
            }catch(err){
                set({
                    loading: false,
                    error: err.response?.data?.message || "Error al eliminar la cancha",
                })
            }
        }
 
}))