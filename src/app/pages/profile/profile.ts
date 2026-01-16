import { Component, OnInit, AfterViewInit, PLATFORM_ID, Inject } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { BottomNav } from '../../components/bottom-nav/bottom-nav';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterModule, CommonModule, BottomNav],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'],
})
export class Profile implements OnInit, AfterViewInit {
  email: string = 'doumbiaoumar@gmail.com';
  nomEtPrenom = 'Oumar Doumbia';
  motDePasse = '********';
  telephone = '+223 94472223';
  constructor(private router: Router, @Inject(PLATFORM_ID) private platformId: Object) {}
  isHistoryCollapsed = false;

  ngOnInit() {
    // Initialization if needed
  }

  ngAfterViewInit() {
    // Animate chart stroke-dashoffset (seulement dans le navigateur)
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        const line = document.querySelector('.chart .line') as SVGPathElement;
        if (line) {
          const len = line.getTotalLength();
          line.style.strokeDasharray = len.toString();
          line.style.strokeDashoffset = len.toString();
          setTimeout(() => {
            line.style.transition = 'stroke-dashoffset 1.6s ease-out';
            line.style.strokeDashoffset = '0';
          }, 200);
        }
      }, 100);
    }
  }

  toggleHistory() {
    this.isHistoryCollapsed = !this.isHistoryCollapsed;
  }

  deleteOrder(event: Event) {
    const item = (event.currentTarget as HTMLElement).closest('.order-item');
    if (item) {
      item.classList.add('removed');
      setTimeout(() => item.remove(), 250);
    }
  }

  deconnexion() {
    this.router.navigate(['/auth/connexion']);
  }
}
