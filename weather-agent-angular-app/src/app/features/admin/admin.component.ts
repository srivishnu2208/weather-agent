import { Component } from '@angular/core';
import { MsalService } from '@azure/msal-angular';

@Component({
  selector: 'app-admin',
  template: `<div *ngIf="isReporterRole">Welcome Admin - Weather Reporter Access</div>`
})
export class AdminComponent {
  isReporterRole = false;

  constructor(private msalService: MsalService) {
    const idToken = msalService.instance.getActiveAccount()?.idTokenClaims;
    this.isReporterRole = idToken?.roles?.includes('Weather.Reporter');
  }
}