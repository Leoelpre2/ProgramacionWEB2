import { Injectable, inject } from "@angular/core";
import { enviroment } from "../enviroments/enviroment";
import { HttpClient } from "@angular/common/http";

@Injectable({providedIn: 'root'})

export class PaypalService {
    private http = inject(HttpClient);
    private apiUrl = `${enviroment.apiUrl}/paypal`;

    crearOrden(payload: {items: any[]; total: number}) {
        return this.http.post<{id: string; status: string}>(`${this.apiUrl}/crear-orden`, payload);
    }

    capturarOrden(orderId: string) {
        return this.http.post<{status: string}>(`${this.apiUrl}/capturar-orden`, {orderId});
    }


}