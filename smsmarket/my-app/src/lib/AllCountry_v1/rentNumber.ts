import axios from "axios";

export const rentNumber = async (countryID: number, serviceID: number) => {
    const requestData = {
        key: process.env.SMS_POOl_API_KEY,
        country: countryID,
        service: serviceID,
        pricing_option: 1
    };
    try {
        const response = await axios.post(`${process.env.SMS_POOL_URL}/purchase/sms`,
            requestData,
             {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
            }
        );
        return response.data;
    } catch (err: any) {
        return err.response.data;
    }
}