import { paypalConfig } from "../config/paypal.config";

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