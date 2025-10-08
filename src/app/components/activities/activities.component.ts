import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-activities',
  imports: [CommonModule ,RouterLink],
  templateUrl: './activities.component.html',
  styleUrl: './activities.component.scss'
})
export class ActivitiesComponent {
  activities = [
     {
      title: 'Sewa Pakhwada',
      // date: 'Nov 15, 2024',
      image: 'assets/SewaPakhwada/SewaPakhwada1.jpeg',
      
    },
    {
      title: 'First Aid Awareness Programme',
      // date: 'May 8, 2024',
      image: 'assets/FirstAidAwarenessProgramme/FirstAidAwarenessProgramme1.jpeg'
    },
    {
      title: 'Blood Donation Camp',
      // date: 'May 12, 2024',
      image:'assets/BloodDonationCamp/BloodDonationCamp2.jpeg',
    },
    {
      title: 'Fruits Distribution',
      // date: 'March 28, 2024',
      image:'assets/FruitsDistribution/FruitsDistribution2.jpeg',
    },
     {
      title: 'Assessment Camp',
      // date: 'March 28, 2024',
      image:'assets/AssessmentCamp/AssessmentCamp1.jpeg',
    }
  ];

}
