import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  devwaresLinks = [
    { label: 'Resources', url: '/' },
    { label: 'About Us', url: '/' },
    { label: 'Contact', url: '/' },
    { label: 'Blog', url: '/' },
  ];

  helpLinks = [
    { label: 'Support', url: '/' },
    { label: 'Sign Up', url: '/' },
    { label: 'Sign In', url: '/' },
  ];

  productLinks = [
    { label: 'Windframe', url: '/' },
    { label: 'Loop', url: '/' },
    { label: 'Contrast', url: '/' },
  ];

 socialIcons = [
  { class: 'fab fa-facebook-f', link: 'https://www.facebook.com/people/Red-Corss-Fatehabad/pfbid0enqSHmvVtbofCsEgZoxfyJodjov1JXpmJV1JcLHfGXRPepNsHaBb2gAfDnTz5n8ql/' },
  { class: 'fab fa-twitter', link: 'https://x.com/redcorssftb' },
  { class: 'fab fa-instagram', link: 'https://www.instagram.com/redcorssftb/' },
    { class: 'fab fa-youtube', link: 'https://www.youtube.com/@RedCrossSocityFatehabad' }
];


}
