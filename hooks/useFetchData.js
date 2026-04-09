
import { useApi } from '@/hooks/useApi';
import { useQuery } from '@tanstack/react-query';

export const useFetchData = (method = '', endpoint = '', query = '') => {
    const postApi = () => useApi(method, endpoint);

    const { data: queryData, isLoading, isSuccess } = useQuery({
        queryKey: [query],
        queryFn: postApi
    })

    return { queryData, isLoading, isSuccess }

}