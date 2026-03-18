import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BrandService {

  private apiKey = '4EWsQYlsJ_cCduvVCivBP4c-f1FWNd-8TswGgksC8Nfb8CgBE3FveDoYbeQaF8FTkqrQksyOU_8zQ451nyStnw'; 

  constructor(private http: HttpClient) {}

  getBrand(domain: string) {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.apiKey}`
    });

    return this.http.get(
      `https://api.brandfetch.io/v2/brands/${domain}`,
      { headers }
    );
  }
}