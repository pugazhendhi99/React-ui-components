import { ChangeEvent, memo, useCallback } from "react";
// import { IFormData } from "../../../model";
import { CheckboxProps } from "../../../props";

interface FormData {
    label: string;
    isSelected: boolean;
    disabled?: boolean;
}

import "./styles.scss";

export const Checkbox = memo(({
    item,
    items = [],
    wrapperClass = "",
    onSelectItem,
    onSelectItems,
    disabled: isItemsDisabled = false,
    name,
    label,
    error,
}: CheckboxProps) => {
    const onChange = useCallback((selItem: FormData, index: number, event: ChangeEvent<HTMLInputElement>) => {
        const isSelected = event.target.checked;
        const changedData = { ...selItem, isSelected };
        
        if (item && onSelectItem) {
            onSelectItem(name ? { [name]: changedData } : changedData);
        } else if (onSelectItems) {
            const selItems = [...items];
            selItems[index] = changedData;
            onSelectItems(name ? { [name]: selItems } : selItems);
        }
    }, [item, items, name, onSelectItem, onSelectItems]);

    const renderCheckBox = useCallback((option: FormData, index: number) => {
        const { label: optionLabel, isSelected, disabled } = option;

        return !isItemsDisabled ? (
            <label key={index} className="checkbox-label">
                <input
                    type="checkbox"
                    onChange={(e) => onChange(option, index, e)}
                    checked={isSelected}
                    disabled={disabled}
                    className="checkbox-input"
                />
                <span className="checkbox-custom"></span>
                {optionLabel}
            </label>
        ) : null;
    }, [isItemsDisabled, onChange]);

    return (
        <div className={`checkbox-container flex-column ${wrapperClass}`}>
            {label && <label className="checkbox-group-label">{label}</label>}
            {item ? renderCheckBox(item, 0) : items.map(renderCheckBox)}
            {error && <p className="checkbox-error">{error}</p>}
        </div>
    );
});