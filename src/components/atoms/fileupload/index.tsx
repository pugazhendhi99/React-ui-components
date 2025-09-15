'use client';

import { ChangeEvent, useState } from "react";
import assets from "../../../../public/logo.svg";
import { ImageView } from "../../../components/atoms";
import { useNotifyPopup } from "../../../hooks";
import { FileUploadProps, FormValueType } from "../../../props";
import { REG_REMOVE_EXTENSION } from "../../../utils/constants";
import  "./styles.scss";

// Local type if not available globally
type JSONObject = { [key: string]: any };

export const FileUpload = ({
  wrapperClass = "",
  children,
  isMultiple = false,
  onChangeData,
  name,
  error,
  maxSize = 2 * 1024 * 1024, // Default to 2MB
  inputClassName = "",
  fileType = "image/*",
}: FileUploadProps) => {
  const { toggleNotify } = useNotifyPopup();
  const [removeKey, setRemoveKey] = useState(Date.now());

  const onChangeValue = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    const toBase64 = (file: File): Promise<JSONObject> => {
      return new Promise((resolve, reject) => {
        if (file.size > maxSize) {
          toggleNotify({
            title: "Image Size Exceeded",
            description: `Please upload image within ${(maxSize / 1024).toFixed(0)}KB`,
            type: "error",
          });
          return reject(new Error("File size exceeded"));
        }

        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () =>
          resolve({
            file: reader.result as string,
            fileName: file.name.replace(REG_REMOVE_EXTENSION, ""),
          });
        reader.onerror = (error) => {
          console.error("Base64 conversion error:", error);
          reject(error);
        };
      });
    };

    try {
      const filePaths = await Promise.all(files.map(toBase64));
      const mappedFiles = filePaths.filter(Boolean) as FormValueType[];

      if (mappedFiles.length && onChangeData) {
        const result = isMultiple
          ? name
            ? { [name]: mappedFiles }
            : mappedFiles
          : name
          ? { [name]: mappedFiles[0] }
          : mappedFiles[0];

        onChangeData(result);
      }
    } catch (error) {
      console.error("Error uploading file:", error);
    } finally {
      // Reset the input to allow re-uploading the same file
      setRemoveKey(Date.now());
    }
  };

  return (
    <div className="file-upload-wrapper">
      <section className={`flex-column-center add-attachment dashed-border ${wrapperClass}`}>
        {children || (
          <section className="upload-content flex-column-center">
            <ImageView src={assets.ic_upload} alt="upload-image" imgSize={16} />
            <label className="choose-file">Drag and drop file here</label>
            <label className="drag-file">or</label>
            <label>Click to browse files</label>
          </section>
        )}
        <input
          key={removeKey}
          type="file"
          className={`file-upload ${inputClassName}`}
          onChange={onChangeValue}
          multiple={isMultiple}
          accept={typeof fileType === "string" ? fileType : fileType?.join(",")}
        />
      </section>
      {error && <p className="error-text">{error}</p>}
    </div>
  );
};
