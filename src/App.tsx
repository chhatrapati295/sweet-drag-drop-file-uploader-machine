import { useState } from "react";
import FilePreview from "./components/FilePreview";

export interface IFile extends File {}

function App() {
  const [selectedFiles, setSelectedFiles] = useState<IFile[]>([]);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Handles file upload from input (Browse button)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    const newFiles = e.target.files ? Array.from(e.target.files) : [];

    // Prevent duplicate file names
    const existingFileNames = new Set(selectedFiles.map((file) => file.name));
    const uniqueNewFiles = newFiles.filter(
      (file) => !existingFileNames.has(file.name)
    );

    setSelectedFiles((prev) => [...prev, ...uniqueNewFiles]);
  };

  // Removes file from the list by name
  const handleDeleteFile = (name: string) => {
    const filteredData = selectedFiles.filter((item) => item.name !== name);
    setSelectedFiles(filteredData);
  };

  // Drag enter and over — show drag style
  const handleEnterDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  // Drag leave — revert drag style
  const handleLeaveDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  // Handles file drop event
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = e.dataTransfer.files
      ? Array.from(e.dataTransfer.files)
      : [];

    // Prevent duplicate file names
    const existingFileNames = new Set(selectedFiles.map((file) => file.name));
    const uniqueDroppedFiles = droppedFiles.filter(
      (file) => !existingFileNames.has(file.name)
    );

    setSelectedFiles((prev) => [...prev, ...uniqueDroppedFiles]);
  };

  return (
    <main className="flex flex-col items-center gap-12 py-16 max-w-[1280px] mx-8">
      <h1 className="text-lg font-semibold">Drag & Drop File Uploader</h1>

      {/* Drag Area */}
      <div
        className={`border-2 border-dashed w-full ${
          isDragging ? "border-green-500 cursor-grab" : "border-gray-400"
        } rounded-xl h-32 flex flex-col justify-center items-center gap-3`}
        onDragEnter={handleEnterDrag}
        onDragOver={handleEnterDrag}
        onDragLeave={handleLeaveDrag}
        onDrop={handleDrop}
      >
        <span className="text-gray-400">Drag & Drop file here or</span>
        <input
          type="file"
          id="file-input"
          multiple
          accept="image/*"
          className="hidden"
          onChange={handleFileUpload}
        />
        <label
          htmlFor="file-input"
          className="text-white bg-green-500 py-1 px-3 rounded-md cursor-pointer"
        >
          Browse files
        </label>
      </div>

      {/* File Preview List */}
      <ul className="w-full flex flex-col gap-1">
        {selectedFiles.length > 0 &&
          selectedFiles.map((file) => (
            <FilePreview
              key={file.name} // safer than using index
              fileData={file}
              handleRemove={handleDeleteFile}
            />
          ))}
      </ul>
    </main>
  );
}

export default App;
