"use client";

import { ChangeEvent, useMemo } from "react";
import { ImageView } from "../../atoms/image-view";
import { DropDownProps, DropdownStyleProps } from "../../../props";
import  "./styles.scss"; // Adjust the path as necessary



export const DropDown = ({
    wrapperClass = "",
    onChangeData,
    error,
    selected,
    options = [],
    label,
    placeholder,
    image,
    disabled
}: DropDownProps) => {
    const onChangeValue = (e: ChangeEvent<HTMLSelectElement>) => {
        const selIndex = e.target.selectedIndex - 1;
        const { name } = e.target;
        const value = options[selIndex];
        const data = { [name]: value };

        onChangeData?.(name ? data : value, selIndex);
    };

    const renderedOptions = options.map((option, index) => (
        <option key={index}>
            {typeof option === "object" ? option?.label : option}
        </option>
    ));

    return (
        <div className={`dropdown-container ${wrapperClass} ${error ? "error" : ""} ${disabled ? "disabled" : ""}`}>
            <div className="dropdown-wrapper">
                <select onChange={onChangeValue} value={typeof selected !== "object" ? selected : selected?.label} disabled={disabled}>
                    <option hidden>{placeholder}</option>
                    {renderedOptions}
                </select>
                <label>{label}</label>
                {!disabled && (
                    <ImageView src={image || "/path/to/default-arrow.png"} alt="down-arrow" imgSize={16} wrapperClass="icon-wrapper" />
                )}
            </div>
            {error && <label className="error-text">{error}</label>}
        </div>
    );
};
