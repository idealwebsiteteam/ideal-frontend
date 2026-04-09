import { OpenNotificationWithIcon } from '@/utils/OpenNotificationWithIcon'
import { useMutation } from '@tanstack/react-query'

export const useMutateData = (method = '', endpoint = '', formData = {}, headers = {}, errorMsg = '', successMsg = '') => {
    // Function to call the API
    const handleContact = (data) => {
        return useApi(method, endpoint, headers, data)
    }

    // Mutation using useMutation
    const mutation = useMutation({
        mutationFn: (formData) => handleContact(formData),
        onError: (error) => {
            OpenNotificationWithIcon('error', errorMsg || error?.response?.data?.message, 2)
        },
        onSuccess: (data) => {
            // form.resetFields();
            OpenNotificationWithIcon('success', successMsg, 2);
        },
    })
    mutation.mutate(formData)
}