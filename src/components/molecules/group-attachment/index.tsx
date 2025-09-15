'use client';
import { FileUpload, ImageView } from "../../../components/atoms";
import { usePopup } from "../../../hooks";
import { GroupFormItemProps, FileAttachmentType } from "../../../props";
import { useState } from "react";
import "./styles.scss";
// Define file types
type FileType = "image" | "video" | "pdf";

// Define the file structure
interface IFile {
    file: string;
    fileName?: string;
    type?: FileType;
}

export const GroupAttachment = ({
    title,
    description,
    name = "",
    isMultiple,
    fileType,
    error,
    value,
    onChangeData,
    errorTextAttachment,
    wrapperClass,
  }: GroupFormItemProps) => {
    const { togglePopup } = usePopup();
    const [files, setFiles] = useState<IFile[]>(() => {
      const initialValue = value as FileAttachmentType;
      return (typeof initialValue === "object" && !Array.isArray(initialValue)
        ? initialValue[name]
        : initialValue) as IFile[];
    });
  
    const handleFileChange = (newFiles: FileAttachmentType) => {
      const processedFiles = (typeof newFiles === "object" && !Array.isArray(newFiles)
        ? newFiles[name]
        : newFiles);
      
      const updatedFiles = isMultiple 
        ? [...files, ...processedFiles] 
        : processedFiles;
      
      setFiles(updatedFiles);
      onChangeData?.({ [name]: updatedFiles });
    };
  
    const removeFile = (index: number) => {
      const updatedFiles = files.filter((_, i) => i !== index);
      setFiles(updatedFiles);
      onChangeData?.({ [name]: updatedFiles });
    };
  
    const previewFile = (file: IFile) => {
      togglePopup({
        isClosable: true,
        children: (
          <div className="media-preview">
            {file.type === "video" ? (
              <video controls autoPlay>
                <source src={file.file} />
              </video>
            ) : file.type === "image" ? (
              <ImageView src={file.file} alt="Preview" />
            ) : (
              <iframe src={file.file} title="Document Preview" />
            )}
          </div>
        ),
      });
    };
  
    const renderFile = (file: IFile, index: number) => {
      return (
        <div key={index} className="file-item">
          {file.type === "pdf" ? (
            <div className="pdf-item">
              <span>{file.fileName || `Document ${index + 1}`}</span>
              <button onClick={() => removeFile(index)}>Remove</button>
            </div>
          ) : (
            <div className="media-item" onClick={() => previewFile(file)}>
              {file.type === "video" ? (
                <video>
                  <source src={file.file} />
                </video>
              ) : (
                <ImageView src={file.file} alt="Media preview" />
              )}
              <button 
                className="remove-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(index);
                }}
              >
                Remove
              </button>
            </div>
          )}
        </div>
      );
    };
  
    return (
      <div className={`group-attachment ${wrapperClass || ""}`}>
        {title && <h3>{title}</h3>}
        {description && <p>{description}</p>}
    
        {errorTextAttachment && <p className="error">{errorTextAttachment}</p>}
    
        {!!files?.length && (
          <div className="files-container">
            {files.map(renderFile)}
          </div>
        )}
    
        <FileUpload
          name={name}
          isMultiple={isMultiple}
          fileType={fileType}
          onChangeData={handleFileChange}
          error={error}
        />
      </div>
    )
  }    