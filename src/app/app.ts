import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { forkJoin } from 'rxjs';
import { BrandService } from './services/brand';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App implements OnInit {
  brands: any[] = [];
  loading = true;

  constructor(private brandService: BrandService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    forkJoin([
      this.brandService.getBrand('apple.com'),
      this.brandService.getBrand('google.com'),
      this.brandService.getBrand('spotify.com')
    ]).subscribe({
      next: (results: any[]) => {
        this.brands = results;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('API error:', err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getColor(color: any): string {
    return color?.hex || color?.value || color?.color || '#cccccc';
  }

  getColorHex(color: any): string {
    const hex = this.getColor(color);
    return hex.toUpperCase();
  }
}