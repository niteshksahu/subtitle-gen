import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { interval, Subscription } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { SubtitleService } from '../subtitle.service';

@Component({
  selector: 'app-status',
  templateUrl: './status.component.html',
  styleUrls: ['./status.component.css']
})
export class StatusComponent implements OnInit, OnDestroy {
  jobId: string | null = null;
  status: any = {};
  pollingSubscription: Subscription | null = null;
  parsedOutputs: any[] = [];
  selectedOutput: any = null;
  vttContent: string = '';
  isLoadingContent: boolean = false;

  constructor(
    private route: ActivatedRoute, 
    private subtitleService: SubtitleService,
    private http: HttpClient
  ) { }

  ngOnInit(): void {
    this.jobId = this.route.snapshot.paramMap.get('id');
    if (this.jobId) {
      this.startPolling();
    }
  }

  startPolling(): void {
    this.pollingSubscription = interval(10000).pipe(
      switchMap(() => this.subtitleService.getJobStatus(this.jobId!))
    ).subscribe(
      response => {
        this.status = response;
        
        // Parse outputs if it's a string
        if (this.status.outputs) {
          if (typeof this.status.outputs === 'string') {
            this.parsedOutputs = JSON.parse(this.status.outputs);
          } else {
            this.parsedOutputs = this.status.outputs;
          }
          this.status.outputs = this.parsedOutputs;
        }
        
        if (this.status.status === 'COMPLETED' || this.status.status === 'FAILED') {
          this.stopPolling();
        }
      },
      error => {
        alert('Error fetching status: ' + error.message);
      }
    );
  }

  getStatusClass(): string {
    const statusMap: any = {
      'COMPLETED': 'status-completed',
      'PROCESSING': 'status-processing',
      'PENDING': 'status-pending',
      'FAILED': 'status-failed'
    };
    return statusMap[this.status.status?.toUpperCase()] || 'status-pending';
  }

  getDownloadUrl(localPath: string): string {
    const filename = localPath.split('/').pop();
    return `http://localhost:8080/api/v1/subtitles/download/${filename}`;
  }

  async viewVttContent(output: any): Promise<void> {
    this.selectedOutput = output;
    this.isLoadingContent = true;
    this.vttContent = '';

    try {
      const url = this.getDownloadUrl(output.localPath);
      const content = await this.http.get(url, { responseType: 'text' }).toPromise();
      this.vttContent = content || '';
    } catch (error) {
      console.error('Error loading VTT content:', error);
      this.vttContent = 'Error loading file content. Please try downloading the file instead.';
    } finally {
      this.isLoadingContent = false;
    }
  }

  closeVttViewer(): void {
    this.selectedOutput = null;
    this.vttContent = '';
  }

  stopPolling(): void {
    if (this.pollingSubscription) {
      this.pollingSubscription.unsubscribe();
    }
  }

  ngOnDestroy(): void {
    this.stopPolling();
  }
}