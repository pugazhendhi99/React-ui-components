'use client';
import React, { ChangeEvent, useState } from "react";
import { ImageView, Button } from "../../atoms";
import { TextFieldProps } from "../../../props";
import "./styles.scss"; // Importing normal CSS

export const TextField = ({
    onChangeData,
    label = "",
    error,
    tailingIcon,
    leadingIcon,
    wrapperClass,
    containerWrapperClass,
    onClickIcon,
    maxLength,
    buttonText,
    value = "",
    type,
    disabled,
    ...restProps
}: TextFieldProps) => {
    const [length, setLength] = useState(value ? value.toString().length : 0);

    const onChangeValue = (e: ChangeEvent<HTMLInputElement>) => {
        let newValue = e.target.value.trimStart();

        if (type === "number") {
            newValue = newValue.replace(/\D/g, "").replace(/^0+/, "");
            if (maxLength && newValue.length > maxLength) {
                newValue = newValue.slice(0, maxLength);
            }
        }

        console.log("Updated Value:", newValue); // Debugging
        setLength(newValue.length);
        onChangeData(e.target.name ? { [e.target.name]: newValue } : newValue);
    };
    return (
        <div className={`text-field-container ${containerWrapperClass}`} {...restProps}>
            <div className={`form-input ${wrapperClass} ${error ? "error-border" : ""} ${disabled ? "disabled" : ""}`}>
                {leadingIcon && (
                    <ImageView
                        src={leadingIcon}
                        alt="input-leading-icon"
                        imgSize={24}
                        className="leading-image-wrapper"
                        onClick={onClickIcon}
                    />
                )}
                <input
                    id={label}
                    type={type === "number" ? "text" : type} // Prevents default number behavior
                    inputMode={type === "number" ? "numeric" : undefined}
                    pattern={type === "number" ? "[0-9]*" : undefined}
                    onChange={onChangeValue}
                    placeholder="Enter value"
                    maxLength={maxLength}
                    value={value} // Ensure the parent component updates this correctly
                    disabled={disabled}
                    {...restProps}
                />
                <label htmlFor={label} className={leadingIcon ? "label-with-icon" : ""}>{label}</label>
                {tailingIcon && (
                    <ImageView
                        src={tailingIcon}
                        alt="input-tailing-icon"
                        imgSize={24}
                        className="tailing-image-wrapper"
                        onClick={onClickIcon}
                    />
                )}
                {buttonText && <Button className="button-wrapper">{buttonText}</Button>}
            </div>

            {maxLength && (typeof value === "string" || Array.isArray(value)) && value.length !== maxLength && (
                <h5 className="character-count">{length}/{maxLength} characters</h5>
            )}
            {error && <p className="error-text">{error}</p>}
        </div>
    );
};
