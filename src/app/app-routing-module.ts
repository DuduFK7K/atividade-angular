import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Media } from './components/media/media';
import { Apolice } from './components/apolice/apolice';
import { Conversor } from './components/conversor/conversor';
import { Imc } from './components/imc/imc';

const routes: Routes = [
  { path: 'media', component: Media },
  { path: 'apolice', component: Apolice },
  { path: 'conversor', component: Conversor },
  { path: 'imc', component: Imc },
  { path: '', redirectTo: '/media', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
