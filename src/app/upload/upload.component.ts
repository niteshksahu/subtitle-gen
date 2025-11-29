import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';
import { SubtitleService } from '../subtitle.service';


@Component({
  selector: 'app-upload',
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.css']
})
export class UploadComponent implements OnInit {
  languages: { code: string, name: string }[] = [];
  sourceLanguage: string | null = null;
  targetLanguages: string[] = [];
  isAudioOnly = false;
  selectedFile: File | null = null;

  constructor(private subtitleService: SubtitleService, private router: Router) { }

  ngOnInit(): void {
    this.subtitleService.getSupportedLanguages().subscribe(langs => {
      this.languages = Object.entries(langs).map(([code, name]) => ({ code, name }));
    });
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  onSubmit(): void {
    if (!this.selectedFile) {
      alert('Please select a file');
      return;
    }

    this.subtitleService.uploadFile(this.selectedFile, this.sourceLanguage, this.isAudioOnly, this.targetLanguages).subscribe(
      response => {
        const jobId = response.jobId;
        this.router.navigate(['/jobs', jobId, 'status']);
      },
      error => {
        alert('Upload failed: ' + error.message);
      }
    );
  }
}