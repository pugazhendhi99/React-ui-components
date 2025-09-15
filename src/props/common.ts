import {ImageProps, StaticImageData} from "next/image"
import {
    InputHTMLAttributes,
    SelectHTMLAttributes,
    ButtonHTMLAttributes,
    ReactNode,
    MouseEvent,
    FormEvent,
    KeyboardEvent,
    ChangeEvent,
    MutableRefObject,
    PropsWithChildren,
} from "react"
import {JSONObject, IFormData, AptCacheQueryData, IFile, IAttachment} from "model"

export type FormValueType = string | string[] | number | IFormData | IFile | IFile[] | JSONObject | Date

export type FileAttachmentType = string | string[] | JSONObject

export type VariantType = "outlined" | "text" | "danger" | "default"| 'contained'

export type PopupType = "dialog" | "popover"

export type DropdownType = IFormData | string | number

export type CustomWheelType = "days" | "months" | "years" | "hours" | "minutes" | "meridians"

export type DateTimePickerType = "date" | "time" | "date-time"



// Removed duplicate import of ImageProps
import { MouseEventHandler } from "react";

export interface ImageViewProps extends Partial<ImageProps> {
    wrapperClass?: string;
    imgWidth?: number;
    imgHeight?: number;
    imgSize?: number;
    placeHolder?: string;
    borderRadius?: number | string; // Supports values like '50%'
    overflow?: "visible" | "hidden" | "scroll" | "auto"; // Matches CSS values
    onClick?: MouseEventHandler<HTMLElement>; // More flexible for div/img
    imageLayout?: "cover" | "contain";
}



export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    buttonType?: VariantType; // If you have variant types like "primary", "secondary", etc.
    wrapperClass?: string;
    
    // ✅ Icons
    leadingIcon?: string | StaticImageData;
    trailingIcon?: string | StaticImageData;
    onClickLeadingIcon?: () => void;
    onClickTrailingIcon?: () => void;
    
    // ✅ Button Size
    buttonWidth?: string | number;  // e.g., "200px" or 200
    buttonHeight?: string | number; // e.g., "50px" or 50
    
    // ✅ Icon Size
    iconWidth?: number;  // e.g., 16, 24, 32
    iconHeight?: number; // e.g., 16, 24, 32
}

export interface ChipItemProps extends IFormData {
    selChipClass?: string
    defaultChipClass?: string
    leadingIcon?: string | StaticImageData
    avatar?: string | StaticImageData
    trailingIcon?: string | StaticImageData
    onClickTrailingIcon?: () => void
    onClickLeadingIcon?: () => void
    onClick?: (index: number, item: ChipItemProps) => void
}

export interface ChipProps {
    chips: ChipItemProps[]
    onSelectItems?: (items: ChipItemProps[]) => void
    wrapperClass?: string
    children?: ReactNode
    isMultiple?: boolean
}

export interface NotifyPopupProps {
    ctaText?: string
    type: "error" | "success" | "information"
    description?: string
    onClickCta?: () => void
    title?: string
    animate?: boolean
}

export interface INotifyPopup {
    notify: NotifyPopupProps | null
    toggleNotify: (alert?: NotifyPopupProps) => void
}

export interface SkeletonLoaderProps {
    loading?: LoaderType
}

export interface BreadCrumbsProps {
    items: string[]
}

export interface IPopup {
    title?: string;
    message?: string;
    primaryButton?: string;
    secondaryButton?: string;
    onClickPrimary?: () => void;
    onClickSecondary?: () => void;
    leadingIcon?: string;
    closeIcon?: boolean;
    buttonType?: "default" | "outlined" | "text"; // Ensure this matches Button types
    isClosable?: boolean;
    isTooDark?: boolean;
    children?: React.ReactNode;
    type?: "dialog" | "popover";
    heading?: string; // Added heading property
    formFields?: {
        name: string;
        label: string;
        type: string;
        placeholder?: string;
        options?: { value: string; label: string }[];
      }[];
}

export interface PopupProps {
    popup: IPopup
    togglePopup: (popup?: IPopup) => void
    closable?: boolean
}

export interface PopupStyleProps {
    type: PopupType
    heading?: string
}
export interface OtpInputProps {
    error: string
    type?: string
    handleInputChange: (index: number, event: ChangeEvent<HTMLInputElement>) => void
    inputRefs: MutableRefObject<HTMLInputElement[] | null[]>
    otpValues: string[]
    handleKeyDown: (index: number, event: KeyboardEvent<HTMLInputElement>) => void
}

export interface ProfileNameProps {
    name: string
    wrapperClass?: string
    contentClass?: string
    onClick?: () => void
}

export interface CheckboxProps {
    items?: IFormData[]
    item?: IFormData
    name?: string
    disabled?: boolean
    label?: string
    error?: string
    onSelectItems?: (items: IFormData[] | Record<string, IFormData[]>) => void
    onSelectItem?: (items: IFormData | Record<string, IFormData>) => void
    wrapperClass?: string
}

export interface RadioButtonProps extends CheckboxProps {
    items: { id: string; label: string }[]; // Define RadioOption structure inline or replace with the correct type
    onSelectItem: (id: string) => void;
    radioGroupName?: string
    darkMode?: boolean; // Add darkMode as an optional property
}

export interface FormElementProps {
    label?: string
    error?: string
    wrapperClass?: string
}

export interface DropDownProps extends SelectHTMLAttributes<HTMLSelectElement>, FormElementProps {
    options: DropdownType[]
    selected?: DropdownType | null
    onChangeData: (data: DropdownType, selIndex: number) => void
    placeholder?: string
    image?: string | StaticImageData
    items?: [] /* This is mentioned to resolve the build issue */
    className?:string
}

export interface DropdownStyleProps {
    error?: string
    disabled?: boolean
    selected?: DropdownType | null
    label?: string
}

export interface TextFieldProps extends FormElementProps, InputHTMLAttributes<HTMLInputElement> {
    tailingIcon?: string | StaticImageData
    leadingIcon?: string | StaticImageData
    onClickIcon?: () => void
    onChangeData: (value: FormValueType) => void
    buttonText?: string
    containerWrapperClass?: string
    maxLength?: number
}

export interface TextCalenderProps extends InputHTMLAttributes<HTMLInputElement> {
    onChangeData: (value: FormValueType) => void
    label: string
    error?: string
    wrapperClass?: string
    startDate?: string
    endDate?: string
    pickerType: "datetime-local" | "date"
    containerWrapperClass?: string
}

export interface DatePickerProps {
    minDate?: Date
    maxDate?: Date
    selDate: Date | null
    type: DateTimePickerType
    onSelectDate?: (date: Date) => void
    onCancel?: () => void
}

export interface TextFieldCalendarProps extends TextFieldProps {
    closable?: boolean
    dateFormat?: string
    startDate?: string | number | Date
    endDate?: string | number | Date
    pickerType?: DateTimePickerType
}

export interface TextAreaProps extends FormElementProps, InputHTMLAttributes<HTMLTextAreaElement> {
    onChangeData: (value: FormValueType) => void;
    label?: string;
    error?: string;
    maxLength?: number;
    wrapperClass?: string;
}
type FileType =
    | "image/apng"
    | "image/bmp"
    | "image/gif"
    | "image/jpeg"
    | "image/pjpeg"
    | "image/png"
    | "image/svg+xml"
    | "image/tiff"
    | "image/webp"
    | "image/x-icon"
    | "video/mp4"
    | "video/x-m4v"
    | "video/*"
    | "application/pdf"
    | "image/*"

    export interface Base64File {
        file: string;       // base64 string
        fileName: string;   // original file name (without extension)
      }

    export interface FileUploadProps {
        disabled?: boolean;
        wrapperClass?: string;
        inputClassName?: string;
        name?: string;
        children?: React.ReactNode;
        isMultiple?: boolean;
        fileType?: string | string[]; // e.g., "image/*" or ["image/png", "image/jpeg"]
        maxSize?: number; // in bytes (default: 150KB = 153600)
        error?: string;
        onChangeData?: (value: FormValueType | { [key: string]: FormValueType }) => void;
      }

export interface PageContainerProps {
    className?: string
    title: string
    searchText?: string
    buttonText?: string
    onClickButton?: () => void
    onChangeSearch?: (value: FormValueType) => void
    onChangeFilter?: (filter: DropdownType) => void
    searchPlaceHolder?: string
    filterItems?: DropdownType[]
    value?: string
    name?: string
    headerLabel?: string
    searchWrapper?: string
    showBack?: boolean
    leadingIcon?: StaticImageData
    children?: ReactNode
    tabs?: IFormData[]
    selIndex?: number
    onClickTab?: (index: number, item: JSONObject) => void
    buttonChildren?: ReactNode
}

export interface TableHeaderProps {
    title: string
    rowKey: string
    className?: string
}

export interface TableProps<T> {
    tableItems: T[]
    tableHeaders: TableHeaderProps[]
    maxItems?: number
    wrapperClass?: string
    onClickToRoute?: (id?: string) => void
    isLoading?: boolean
    resetTrigger?: number
    paginationWrapperClass?: string
    tableClassName?: string
}
export interface CarouselProps {
    children: ReactNode
    webItems?: number
    mobItems?: number
    showButton?: boolean
    showDots?: boolean
    dotClass?: string
    itemClass?: string
    containerClass?: string
    slideClass?: string
    autoPlay?: boolean
    isSwipe?: boolean
    slideItems?: number
}

export interface TabProps {
    isChip?: boolean
    tabs?: IFormData[]
    selIndex?: number
    onClickTab?: (index: number, item: JSONObject) => void
    wrapperClass?: string
}

export interface ITabStyle {
    isChip: boolean
}

export interface VideoProps {
    url: string
    type: string
}

export interface MediaPreviewProps {
    item: VideoProps
    onClickClose?: () => void
}

export interface MediaProps extends MediaPreviewProps {
    wrapperClass?: string
    onClick?: (value: VideoProps) => void
}

export interface FormContainerProps {
    title?: string
    primaryButtonText?: string
    secondaryButtonText?: string
    children?: ReactNode
    wrapperClass?: string
    disablePrimary?: boolean
    disableSecondary?: boolean
    onCancel?: () => void
    onSubmit: (event?: FormEvent<HTMLFormElement>) => void
    disclaimerText?: string
}

export interface RootLayoutProps extends PropsWithChildren {
    params: JSONObject
}

export interface DialogContentProps {
    isClosable?: boolean
    primaryButtonText?: string
    secondaryButtonText?: string
    onPrimaryClick?: () => void
    onSecondaryClick?: () => void
    title?: string
    body?: ReactNode
}

export interface StatusButtonProps {
    status?: string
}

export interface AttachmentDetailProps {
    attachmentList: IAttachment[] | undefined
}

export interface CopyLinkProps {
    link: string
}

export interface DialogProps {
    showDialog: boolean
    content?: DialogContentProps
    toggleDialog: (content?: DialogContentProps) => void
}

export type LoaderType = "full_page" | "pagination"

export interface PageLoaderProps {
    togglePageLoader: (type?: LoaderType | boolean) => void
}

export interface GroupFormItemProps extends FileUploadProps {
    elementType:
        | "input"
        | "drop-down"
        | "text-area"
        | "date-picker"
        | "file-picker"
        | "checkbox"
        | "radio-button"
        | "profile-picker"
    label?: string
    error?: string
    title?: string
    description?: string
    value?: FormValueType | IAttachment | IAttachment[]
    name?: string
    placeholder?: string;
    radioGroupName?: string
    maxLength?: number
    options?: DropdownType[]
    option?: IFormData
    type?: string
    disabled?: boolean
    wrapperClass?: string
    pickerType?: "date" | "datetime-local"
    dateFormat?: string
    childTop?: ReactNode
    childBottom?: ReactNode
    onChangeValue: (data: JSONObject, selIndex?: number) => void
    startDate?: string
    endDate?: string
    errorTextAttachment?: string
    className?:string
}

export interface GroupFormProps {
    title?: string
    childElements: GroupFormItemProps[]
    children?: ReactNode
    formElements: any; // Add the formElements property
    onSubmit: (formData: any) => void;
  submitLabel: string;
}

export interface FormModuleProps<T> {
    queriesArray: AptCacheQueryData[]
    data?: T
    userType?: string
    isFromDashboard: boolean
    onSetPositionAfterCreate?: (position: string) => void
}

export interface MoreOption {
    label: string
    onClick: () => void
}
export interface MoreOptionsProps {
    options: MoreOption[]
    wrapperClass?: string
}

export interface ToolTipProps {
    isVisible: boolean
    apartmentId?: string
    toggleVisible: (isVisible: boolean) => void
}

export type WheelPickerAnimation = "flat" | "wheel"

export interface WheelPickerProps {
    animation?: WheelPickerAnimation
    items: string[]
    selected: number
    type: CustomWheelType
    onChange: (type: CustomWheelType, position: number) => void
}

export interface WheelPickerStyleProps {
    containerHeight: string
    itemHeight: string
    dynamicSpace: string
}

export interface ProfileUploadProps {
    wrapperClass?: string
    onChangeData: (data: FormValueType) => void
    value?: FormValueType
    name?: string
}
