import { Routes } from '@angular/router';
import { BscComponent } from './pages/bsc/bsc.component';
import { BaComponent } from './pages/ba/ba.component';
import { BcaComponent } from './pages/bca/bca.component';
import { MscComponent } from './pages/msc/msc.component';
import { BaBedComponent } from './pages/ba-bed/ba-bed.component';
import { BscBedComponent } from './pages/bsc-bed/bsc-bed.component';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
{ path: 'home', component: HomeComponent },
  { path: 'bsc', component: BscComponent },
  { path: 'ba', component: BaComponent },
  { path: 'ba-bed', component: BaBedComponent },
  { path: 'bsc-bed', component: BscBedComponent },
  { path: 'bca', component: BcaComponent },
  { path: 'msc', component: MscComponent },

  // FIXED fallback
  { path: '**', redirectTo: 'bca' }
];
