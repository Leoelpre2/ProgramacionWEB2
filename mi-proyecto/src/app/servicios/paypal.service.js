export const paypalConfig={
    clientid: process.env.PAYPAL_CLIENT_ID,
    secret: process.env.PAYPAL_CLIENT_SECRET,
    baseURL: process.env.PAYPAL_BASE_URL
};

import { paypalConfig } from './paypal.service.js';
function getBasicAuth(){
    return Buffer.from(`${paypalConfig.clientid}:${paypalConfig.secret}`).toString('base64');

}

export async function getAccessToken(){
    const response = await fetch(`${paypalConfig.baseURL}/v1/oauth2/token`,{
        method: 'POST',
        headers: {
            'Authorization': `Basic ${getBasicAuth()}`,
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: 'grant_type=client_credentials'
    });
    if(!response.ok){
        throw new Error('Failed to obtain access token');
    }
    const data = await response.json();
    return data.access_token;
}

export async function createOrder(orderData){
    const accessToken = await getAccessToken();
    const response = await fetch(`${paypalConfig.baseURL}/v2/checkout/orders`,{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
            intent: 'CAPTURE',
            purchase_units: [{
                amount: {
                    currency_code: 'MXN',
                    value: orderData.total.toFixed(2)
                }
            }]
        })
    });
    return await response.json();
}   
