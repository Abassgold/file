import axios from "axios";

export const ServicePrice = async (countryID: number, serviceID: number) => {
    const requestData = {
        key: process.env.SMS_POOl_API_KEY,
        country: countryID,
        service: serviceID
    };
    const { data } = await axios.post(`${process.env.SMS_POOL_URL}/request/price`,
        requestData,
        {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        }
    )
    return (parseFloat(data.high_price) * 1500) + 1500;
}