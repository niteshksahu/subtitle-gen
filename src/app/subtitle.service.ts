import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SubtitleService {
  private apiUrl = 'http://localhost:8080/api/v1/subtitles';

  constructor(private http: HttpClient) { }

  getSupportedLanguages(): Observable<{ [key: string]: string }> {
    return this.http.get<{ [key: string]: string }>(`${this.apiUrl}/languages`);
  }

  uploadFile(file: File, language: string | null, isAudioOnly: boolean, targetLanguages: string[]): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    if (language) formData.append('language', language);
    formData.append('isAudioOnly', isAudioOnly.toString());
    targetLanguages.forEach(lang => formData.append('targetLanguages', lang));

    return this.http.post(`${this.apiUrl}/upload`, formData);
  }

  getJobStatus(jobId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/jobs/${jobId}/status`);
  }

  getAllJobs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/jobs`);
  }
}

