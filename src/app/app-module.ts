import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ChildOne } from './child-one/child-one';
import { ChildTwo } from './child-two/child-two';
import { Header } from './header/header';
import { Resume } from './resume/resume';

@NgModule({
  declarations: [
    App,
    ChildOne,
    ChildTwo,
    Header,
    Resume
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
