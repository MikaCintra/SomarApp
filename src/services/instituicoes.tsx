import{api} from "@/lib/api";

export const listarInstituicoes = async () => {
    const {data} = await api.get("api/v1/listar-ongs");
    return data;
};