"use client"

import { ChangeEvent, useState } from "react"
import { TextAreaProps } from "../../../props"
import "./styles.scss"

export const TextArea = (props: TextAreaProps) => {
    const {
        onChangeData,
        label = "",
        error,
        maxLength,
        wrapperClass,
        className,
        ...rest
    } = props

    const [length, setLength] = useState(0)

    const onChangeValue = (e: ChangeEvent<HTMLTextAreaElement>) => {
        const value = e.target.value.trimStart()
        const key = e.target.name
        const data = { [key]: value }
        setLength(value.length)
        onChangeData(key ? data : value)
    }

    return (
        <div className={wrapperClass}>
            <div className="text-area-wrapper">
                <textarea
                    id="text-area"
                    name={props.name}
                    className={`text-area ${className || ""}`}
                    onChange={onChangeValue}
                    maxLength={maxLength}
                    placeholder="Text area"
                    {...rest}
                />
            </div>
            {label && <label htmlFor="text-area">{label}</label>}

            {maxLength && (
                <h5 className="character-count">
                    {length}/{maxLength} characters
                </h5>
            )}
            {error && <p className="error-text">{error}</p>}
        </div>
    )
}
