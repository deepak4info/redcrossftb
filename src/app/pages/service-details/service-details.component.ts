import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-service-details',
  imports: [CommonModule,],
  templateUrl: './service-details.component.html',
  styleUrls: ['./service-details.component.scss']
})
export class ServiceDetailsComponent implements OnInit {
  service: any;
  services = [
    { 
      img: 'https://redcrossrajasthan.in/wp-content/uploads/2024/06/WhatsApp-Image-2024-06-06-at-19.21.11-1-1200x554.jpeg.webp', 
      name: 'OPD', 
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
    },
    { 
      img: 'https://redcrossrajasthan.in/wp-content/uploads/2024/06/WhatsApp-Image-2024-06-06-at-19.24.04-1-1-800x1732.jpeg.webp', 
      name: 'Ambulance on Call', 
      description: 'This is a detailed description about Ambulance on Call and his contributions.'
    },
    { 
      img: 'https://redcrossrajasthan.in/wp-content/uploads/2024/06/WhatsApp-Image-2024-06-06-at-19.26.06-1-1-scaled-e1718007867476.jpeg.webp', 
      name: 'Office', 
      description: 'A detailed overview of the work and contributions of Office.'
    },
    { 
      img: 'https://redcrossrajasthan.in/wp-content/uploads/2024/05/redcross.jpeg.webp', 
      name: 'St. John Ambulance', 
      description: 'St. John Ambulance Association was established in 1912 and St. John Ambulance Brigade in 1928 in India.St. John Ambulance India is the Indian branch of St. John Ambulance, an international organization involved in teaching and practice of medical first aid and the provision of ambulance services. It has its national headquarters in Delhi and operates as a federation. There are two operational wings often called the Association Wing (which delivers first aid training) and the Brigade Wing (which delivers first aid at public events).'
    },
    { 
      img: 'https://redcrossrajasthan.in/wp-content/uploads/2024/06/WhatsApp-Image-2024-06-06-at-19.28.02-1-1200x554.jpeg.webp', 
      name: 'First Aid Training', 
      description: 'Details about the services provided by First Aid Training.'
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const name = this.route.snapshot.paramMap.get('name');
    this.service = this.services.find(s => s.name === name);
  }
}
