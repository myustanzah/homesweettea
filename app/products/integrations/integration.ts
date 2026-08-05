import { useAppMutation } from "@/helpers/hooks/useAppMutations";
import { ProductType } from "./integrationsProps";
import axios, { AxiosError } from "axios";
import RequestProductProps = ProductType.GetListProducts.RequestProps
import ResponseProductProps = ProductType.GetListProducts.ResponseProps


export namespace Integrations {
  export const useMutationGetProducts = () => {
    return useAppMutation<RequestProductProps, AxiosError<ResponseProductProps>, ResponseProductProps>({
        mutationFn: async (variables) => {
            const response = await axios.get('/api/products', variables);
            return response.data
        }
    })
  };
}