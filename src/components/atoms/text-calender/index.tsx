import { ChangeEvent, memo } from "react";
import { TextCalenderProps } from "../../../props";
import "./styles.scss";

export const TextCalender = memo((props: TextCalenderProps) => {
    const {
        onChangeData,
        label = "",
        error,
        wrapperClass = "",
        pickerType,
        value,
        startDate,
        endDate,
        containerWrapperClass = "",
        ...restProps
    } = props;

    const onChangeValue = (e: ChangeEvent<HTMLInputElement>) => {
        const { value, name } = e.target;
        const trimmedValue = value.trimStart();
        onChangeData(name ? { [name]: trimmedValue } : trimmedValue);
    };

    return (
        <div className={`text-calendar-container ${containerWrapperClass}`} {...restProps}>
            <div className={`form-input flex ${wrapperClass}`}>
                <input
                    id={label}
                    onChange={onChangeValue}
                    type={pickerType}
                    value={value}
                    min={startDate}
                    max={endDate}
                    {...restProps}
                />
                {label && <label htmlFor={label}>{label}</label>}
            </div>
            {error && <p className="error-text">{error}</p>}
        </div>
    );
});