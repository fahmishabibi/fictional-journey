
import React from 'react';
import { Button } from "@/components/ui/button";

interface ImagePreviewProps {
  previewUrl: string | null;
  setPreviewUrl: (url: string | null) => void;
  setImageFile: (file: File | null) => void;
  setIsAddMealOpen: (isOpen: boolean) => void;
}

const ImagePreview: React.FC<ImagePreviewProps> = ({ 
  previewUrl, 
  setPreviewUrl, 
  setImageFile,
  setIsAddMealOpen 
}) => {
  if (!previewUrl) return null;

  return (
    <div className="mt-4 glassmorphism p-4 rounded-lg animate-fade-in">
      <h3 className="text-lg font-medium mb-2">Food Image Analysis</h3>
      <div className="flex flex-col md:flex-row gap-4">
        <img 
          src={previewUrl} 
          alt="Food preview" 
          className="w-full md:w-1/3 h-40 object-cover rounded-lg"
        />
        <div className="flex-1 glassmorphism p-4 rounded-lg">
          <h4 className="font-medium text-health-light-brown">AI Analysis Results:</h4>
          <p className="text-sm mt-2">Processing image to identify food items and nutritional content...</p>
          <div className="mt-3 space-y-2">
            <p className="text-sm"><span className="text-health-light-brown">Likely Foods:</span> Analyzing...</p>
            <p className="text-sm"><span className="text-health-light-brown">Benefits:</span> Will be provided by nutrition experts</p>
            <p className="text-sm"><span className="text-health-light-brown">Medical Insights:</span> Awaiting doctor and hospital analysis</p>
          </div>
        </div>
      </div>
      <div className="flex justify-end gap-2 mt-4">
        <Button variant="outline" onClick={() => {
          setPreviewUrl(null);
          setImageFile(null);
        }}>
          Cancel
        </Button>
        <Button onClick={() => setIsAddMealOpen(true)}>
          Add to Meal Log
        </Button>
      </div>
    </div>
  );
};

export default ImagePreview;
