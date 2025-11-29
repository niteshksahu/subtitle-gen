import { Component, OnInit } from '@angular/core';
import { SubtitleService } from '../subtitle.service';



@Component({
  selector: 'app-job-list',
  templateUrl: './job-list.component.html',
  styleUrls: ['./job-list.component.css']
})
export class JobListComponent implements OnInit {
  jobs: any[] = [];

  constructor(private subtitleService: SubtitleService) { }

  ngOnInit(): void {
    this.subtitleService.getAllJobs().subscribe(jobs => {
      this.jobs = jobs;
    });
  }
}
