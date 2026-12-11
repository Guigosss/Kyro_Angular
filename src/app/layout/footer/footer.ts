import { Component } from '@angular/core';
import { APP_NAME, APP_VERSION, TRAINING_CENTER } from '../../core/app-info';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly appName = APP_NAME;
  protected readonly version = APP_VERSION;
  protected readonly trainingCenter = TRAINING_CENTER;
  protected readonly year = new Date().getFullYear();
}
