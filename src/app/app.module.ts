
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { StatusComponent } from './status/status.component';
import { JobListComponent } from './job-list/job-list.component';
import { UploadComponent } from './upload/upload.component';
import { AppComponent } from './app.component';


const routes: Routes = [
  { path: '', component: UploadComponent },
  { path: 'jobs', component: JobListComponent },
  { path: 'jobs/:id/status', component: StatusComponent }
];

@NgModule({
  declarations: [
    AppComponent,
    UploadComponent,
    JobListComponent,
    StatusComponent,
  ],
  imports: [
    
    BrowserModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})

export class AppModule { }
