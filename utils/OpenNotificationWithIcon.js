import { notification } from "antd"
const default_key = "default_key"
// Notification Function
export const OpenNotificationWithIcon = (type, message, duration = 2, key) => {
    notification[type]({
        key: key ? key : default_key,
        message: message,
        placement: 'top',
        duration
    })
}