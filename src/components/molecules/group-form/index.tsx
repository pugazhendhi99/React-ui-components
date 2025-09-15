import { Fragment } from "react"
import {
  DropDown,
  TextArea,
  TextField,
  ProfileUpload,
  Checkbox,
  RadioButton,
  TextCalender
} from "../../atoms"
import { GroupAttachment } from "../group-attachment"
import {
  GroupFormItemProps,
  GroupFormProps,
  DropdownType,
  FormValueType
} from "../../../props"

export const GroupForm = ({ title, childElements, children }: GroupFormProps) => {
  const renderElement = (
    child: GroupFormItemProps,
    handleChange: (data: FormValueType) => void,
    handleMultiSelect: (items: FormData[] | Record<string, FormData[]>) => void
  ) => {
    const {
      elementType,
      name,
      label = "",
      type = "text",
      value,
      options,
      option,
      error,
      disabled,
      pickerType = "date",
      maxLength,
      startDate,
      endDate,
      radioGroupName,
      className,
      wrapperClass = ""
    } = child

    const baseProps = { name, label, error, disabled }

    const inputValue =
      typeof value === "string" || typeof value === "number" ? value : ""

    const inputProps = {
      ...baseProps,
      onChangeData: handleChange,
      value: inputValue,
      type,
      className,
      wrapperClass: `dual-element ${wrapperClass}`
    }

    const checkboxProps = {
      ...baseProps,
      items: options as FormData[],
      item: option,
      onSelectItem: handleChange,
      onSelectItems: handleMultiSelect,
      wrapperClass: `single-element ${wrapperClass}`
    }

    switch (elementType) {
      case "profile-picker":
        return (
          <ProfileUpload
            {...baseProps}
            value={value}
            onChangeData={handleChange}
            wrapperClass={`single-element ${wrapperClass}`}
          />
        )
      case "file-picker":
        return (
          <GroupAttachment
            {...child}
            onChangeData={handleChange}
            wrapperClass={`single-element ${wrapperClass}`}
          />
        )
      case "drop-down":
        return (
          <DropDown
            {...inputProps}
            options={options!}
            selected={value as DropdownType}
          />
        )
      case "input":
        return (
          <TextField
            {...inputProps}
            maxLength={maxLength}
            containerWrapperClass={wrapperClass}
          />
        )
      case "date-picker":
        return (
          <TextCalender
            {...inputProps}
            pickerType={pickerType}
            startDate={startDate}
            endDate={endDate}
            containerWrapperClass={wrapperClass}
          />
        )
      case "text-area":
        return (
          <TextArea
            {...inputProps}
            maxLength={maxLength}
            wrapperClass={`single-element ${wrapperClass}`}
          />
        )
      case "checkbox":
        return <Checkbox {...checkboxProps} />
      case "radio-button":
        return (
          <RadioButton
            {...checkboxProps}
            items={(options as { id: string; label: string }[]) ?? []}
            radioGroupName={radioGroupName}
          />
        )
      default:
        return null
    }
  }

  const renderChild = (child: GroupFormItemProps, index: number) => {
    const { childTop, childBottom, onChangeValue, name } = child

    const handleChange = (data: FormValueType) =>
      onChangeValue(data as Record<string, any>)

    const handleMultiSelect = (
      items: FormData[] | Record<string, FormData[]>
    ) => onChangeValue(items as Record<string, any>)

    return (
      <Fragment key={name || index}>
        {childTop}
        {renderElement(child, handleChange, handleMultiSelect)}
        {childBottom}
      </Fragment>
    )
  }

  return (
    <div className="group-form">
      <h5>{title}</h5>
      <section className="brand-section">
        {childElements.map(renderChild)}
        {children}
      </section>
    </div>
  )
}

export default GroupForm