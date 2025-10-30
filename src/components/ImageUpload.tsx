import { Upload } from 'lucide-react';

interface ImageUploadProps {
  onImageUpload: (imageDataUrl: string) => void;
}

export default function ImageUpload({ onImageUpload }: ImageUploadProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        onImageUpload(result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="upload-container">
      <label htmlFor="image-upload" className="upload-label">
        <Upload size={32} />
        <span>Upload Image</span>
        <input
          id="image-upload"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="file-input"
        />
      </label>
    </div>
  );
}
