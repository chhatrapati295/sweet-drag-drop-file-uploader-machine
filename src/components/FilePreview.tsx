import { useEffect, useState } from "react";
import { IFile } from "../App";

interface IFilePreviewProps {
  fileData: IFile;
  handleRemove: (fileName: string) => void;
}

const FilePreview = ({ fileData, handleRemove }: IFilePreviewProps) => {
  const [previewUrl, setPreviewUrl] = useState<string>("");

  useEffect(() => {
    // Create preview URL for the image
    const url = URL.createObjectURL(fileData);
    setPreviewUrl(url);

    // Cleanup to prevent memory leak
    return () => URL.revokeObjectURL(url);
  }, [fileData]);

  if (!fileData) return null;

  return (
    <div className="flex justify-between gap-4 p-2 border rounded-md w-full">
      <div className="flex gap-4 items-center break-all">
        <img src={previewUrl} alt={fileData.name} height={40} width={40} />
        <div className="flex flex-col">
          <span>{fileData.name}</span>
          <span className="text-gray-400 text-sm">
            {(fileData.size / 1024).toFixed(1)} KB
          </span>
        </div>
      </div>
      <button
        onClick={() => handleRemove(fileData.name)}
        className="bg-red-300 w-6 h-6 rounded-full shrink-0"
      >
        x
      </button>
    </div>
  );
};

export default FilePreview;
