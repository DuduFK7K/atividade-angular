import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Menu } from './components/menu/menu';
import { Media } from './components/media/media';
import { Apolice } from './components/apolice/apolice';
import { Conversor } from './components/conversor/conversor';
import { Imc } from './components/imc/imc';
import { FormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  declarations: [App, Menu, Media, Apolice, Conversor, Imc],
  imports: [BrowserModule, AppRoutingModule, FormsModule, NgbModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration(withEventReplay())],
  bootstrap: [App],
})
export class AppModule {}
