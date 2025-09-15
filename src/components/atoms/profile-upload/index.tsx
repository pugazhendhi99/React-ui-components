'use client';
import { useState, useRef } from "react";
import logo from "../../../../public/logo.svg";
import { FileUpload, ImageView } from "../../atoms";
import { ProfileUploadProps } from "../../../props";
import "./styles.scss";

export const ProfileUpload = ({
  wrapperClass = "",
  onChangeData,
  value,
  name,
}: ProfileUploadProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState(value || logo); // Store uploaded image

  const triggerUpload = () => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        setPreview(base64); // Set new image preview
        onChangeData?.({
          [name]: {
            file: base64,
            fileName: file.name,
          },
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className={`profile-upload ${wrapperClass}`}>
      <FileUpload
        wrapperClass="attachment-wrapper"
        isMultiple={false}
        name={name}
        fileType="image/*"
        onChangeData={onChangeData}
        inputClassName="input-wrapper"
      >
        <figure className="upload-image" onClick={triggerUpload}>
          {/* Show uploaded image instead of default */}
          <ImageView
            src={preview}
            alt="profile"
            wrapperClass="profile-image"
            imageLayout="cover"
          />
          <ImageView
            src={logo}
            alt="camera"
            imgSize={24}
            wrapperClass="camera-icon"
          />
        </figure>

        {/* Hidden file input */}
        <input
          ref={inputRef}
          type="file"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
      </FileUpload>
    </div>
  );
};
