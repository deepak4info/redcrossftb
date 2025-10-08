import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-activity-details',
  imports: [CommonModule],
  templateUrl: './activity-details.component.html',
  styleUrls: ['./activity-details.component.scss']
})
export class ActivityDetailsComponent implements OnInit {
  activity: any;
  activities = [
     {
      title: 'Sewa Pakhwada',
      // date: 'Nov 15, 2024',
     images: [
    'assets/SewaPakhwada/SewaPakhwada1.jpeg',
    'assets/SewaPakhwada/SewaPakhwada2.jpeg',
    'assets/SewaPakhwada/SewaPakhwada3.jpeg',
    'assets/SewaPakhwada/SewaPakhwada4.jpeg',
  ],
      description:'Sewa Pakhwada is an annual service initiative in India, observed from September 17 to October 2. It promotes community service, health camps, blood donation drives, tree plantation, and cleanliness activities, encouraging citizens to participate in social welfare and civic responsibility.'
    },
    {
      title: 'First Aid Awareness Programme',
      // date: 'May 8, 2024',
          images: [
    'assets/FirstAidAwarenessProgramme/FirstAidAwarenessProgramme1.jpeg',
    'assets/FirstAidAwarenessProgramme/FirstAidAwarenessProgramme2.jpeg',
    'assets/FirstAidAwarenessProgramme/FirstAidAwarenessProgramme3.jpeg',
    'assets/FirstAidAwarenessProgramme/FirstAidAwarenessProgramme4.jpeg',

  ],
   description: 'First Aid Awareness Programme A programme to teach basic emergency skills like CPR, treating cuts, burns, fractures, and choking, so participants can respond quickly and help save lives'
    },
    {
      title: 'Blood Donation Camp',
      // date: 'May 12, 2024',
  images: [
    'assets/BloodDonationCamp/BloodDonationCamp1.jpeg',
    'assets/BloodDonationCamp/BloodDonationCamp2.jpeg',
    'assets/BloodDonationCamp/BloodDonationCamp3.jpeg',
    'assets/BloodDonationCamp/BloodDonationCamp4.jpeg'
  ],
   description: 'A blood donation camp was organized in Fatehabad where several volunteers donated blood to help save lives.'
    },
    {
      title: 'Fruits Distribution',
      // date: 'March 28, 2024',
     images: [
      
    'assets/FruitsDistribution/FruitsDistribution1.jpeg',
    'assets/FruitsDistribution/FruitsDistribution2.jpeg',
    'assets/FruitsDistribution/FruitsDistribution3.jpeg',
    'assets/FruitsDistribution/FruitsDistribution4.jpeg'
  ],
   description: 'Fruits Distribution An initiative to provide fresh fruits to participants, promoting healthy eating habits and well-being.'
    },
     {
      title: 'Assessment Camp',
      // date: 'March 28, 2024',
     images: [
      
    'assets/AssessmentCamp/AssessmentCamp2.jpg',
    'assets/AssessmentCamp/AssessmentCamp3.jpg',
    'assets/AssessmentCamp/AssessmentCamp4.jpg',
    'assets/AssessmentCamp/AssessmentCamp5.jpg'
  ],
   description: 'Assessment Camp A programme organized to evaluate and assess participants’ skills, knowledge, or health through systematic tests and activities, helping identify strengths and areas for improvement.'
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const title = this.route.snapshot.paramMap.get('title');
    this.activity = this.activities.find(activity => activity.title === title);
  }
}
