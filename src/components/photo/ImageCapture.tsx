
import React from 'react';
import { Button } from "@/components/ui/button";
import { Camera, Upload } from 'lucide-react';

interface ImageCaptureProps {
  setIsPhotoMode: (isPhotoMode: boolean) => void;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const ImageCapture: React.FC<ImageCaptureProps> = ({ setIsPhotoMode, handleFileChange }) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 animate-float-vertical">
      <Button 
        onClick={() => setIsPhotoMode(true)}
        className="flex items-center gap-2 bg-health-green hover:bg-health-green/80"
      >
        <Camera className="h-4 w-4" />
        Take Photo
      </Button>
      
      <div className="relative">
        <input
          type="file"
          id="cameraInput"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleFileChange}
        />
        <Button 
          onClick={() => document.getElementById('fileInput')?.click()}
          className="flex items-center gap-2 bg-health-light-brown hover:bg-health-brown"
        >
          <Upload className="h-4 w-4" />
          Upload Image
        </Button>
        <input
          type="file"
          id="fileInput"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
};

export default ImageCapture;
