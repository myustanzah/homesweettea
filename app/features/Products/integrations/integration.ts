import { useAppMutation } from "@/app/shared/hooks/useAppMutations";
import type { ProductRequest, ProductResponse } from "./integrationsProps";
import axios from "axios";



export const useMutationGetProducts = () => {
    return useAppMutation<ProductResponse, ProductRequest>({
        mutationFn: async (variables) => {
            const response = await axios.get('/api/products', { params: variables });
            return response.data
        }
    })
};
