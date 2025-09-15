import { ChangeEvent } from "react";
import { RadioButtonProps } from "../../../props";

export const RadioButton = ({
    items = [],
    onSelectItem,
    wrapperClass = "",
    name,
    label,
    error,
    radioGroupName = "radio-group",
    darkMode = false,
}: RadioButtonProps) => {
    const onChange = (id: string) => {
        onSelectItem(id);
    };

    return (
        <div className={`${wrapperClass} flex-column ${darkMode ? "dark-mode" : ""}`}>
            {label && <label className="radio-box-label">{label}</label>}
            {items.map(({ id, label }) => (
                <label key={id}>
                    <input
                        type="radio"
                        onChange={() => onChange(id)}
                        name={radioGroupName}
                    />
                    <span className="checkmark"></span>
                    {label}
                </label>
            ))}
            {error && <p className="error-text">{error}</p>}
        </div>
    );
};
