import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Ocr } from '@capacitor-community/image-to-text';

@Injectable({ providedIn: 'root' })
export class OcrService {

  // ✅ 4 letters + 6 numbers
  private chassisRegex = /[A-Z]{4}[0-9]{6}/g;

  async scanChassis(): Promise<string> {
debugger;
    try {
      const photo = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera
      });

      let imagePath = '';

if (photo.path) {
  // 📱 Mobile (Android/iOS)
  imagePath = photo.path;
} else if (photo.webPath) {
  // 💻 Web / Laptop
  imagePath = photo.webPath;
} else {
  return 'No image';
}

      const result = await Ocr.detectText({
        filename: photo.path
      });

      // 🔹 Combine all detected text
      let fullText = '';
      for (const line of result.textDetections) {
        fullText += line.text + ' ';
      }

      console.log('RAW OCR TEXT:', fullText);
      let cleanedText = fullText
        .replace(/\s+/g, '')          // remove spaces
        .replace(/[^A-Za-z0-9]/g, '') // remove special chars
        .toUpperCase();

      console.log('CLEANED TEXT:', cleanedText);

      // ✅ Direct strict match
      const matches = cleanedText.match(/[A-Z]{4}[0-9]{6}/g);

      if (matches && matches.length > 0) {
        console.log('MATCHED CHASSIS:', matches[0]);
        return matches[0];
      }

      return 'Chassis number not found';

    } catch (error) {
      console.log('OCR ERROR:', error);
      return 'Scan failed';
    }
  }
}