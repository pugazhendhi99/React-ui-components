'use client'
import { useState } from "react"
import './style.scss'

// Types
type GroupFormItemProps = {
  name: string
  label: string
  value: any
  elementType: 'input' | 'text-area' | 'date-picker' | 'checkbox' | 'file'
  onChangeValue: (updatedField: Record<string, any>) => void
  type?: string
  options?: Array<{ id: string, label: string }>
  placeholder?: string
  accept?: string
}

type GroupFormProps = {
  title: string
  childElements: GroupFormItemProps[]
  onSubmit: () => void
  currentTheme: string
  setCurrentTheme: (theme: string) => void
}

// GroupForm Component
const GroupForm = ({
  title,
  childElements,
  onSubmit,
  currentTheme,
  setCurrentTheme
}: GroupFormProps) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit()
  }
  const [loading, setLoading] = useState(false)

  return (
    <div className={`group-form theme-${currentTheme}`}>
      <div className="group-form__theme-switcher">
        <button
          className="group-form__theme-switcher-btn group-form__theme-switcher-btn--light"
          onClick={() => setCurrentTheme('light')}
          aria-label="Light theme"
        />
        {/* <button 
          className="group-form__theme-switcher-btn group-form__theme-switcher-btn--dark"
          onClick={() => setCurrentTheme('dark')}
          aria-label="Dark theme"
        /> */}
        <button
          className="group-form__theme-switcher-btn group-form__theme-switcher-btn--ocean"
          onClick={() => setCurrentTheme('ocean')}
          aria-label="Ocean theme"
        />
      </div>

      <h2 className="group-form__title">{title}</h2>
      <div className="form-height">
        <form onSubmit={handleSubmit}>
          <div className="group-form__elements">
            {childElements.map((element) => {
              switch (element.elementType) {
                case 'input':
                  return (
                    <div key={element.name} className="group-form__element">
                      <label className="group-form__label" htmlFor={element.name}>
                        {element.label}
                      </label>
                      <input
                        className="group-form__input"
                        id={element.name}
                        type={element.type || 'text'}
                        value={element.value}
                        onChange={(e) => element.onChangeValue({ [element.name]: e.target.value })}
                        placeholder={element.placeholder}
                      />
                    </div>
                  )
                case 'text-area':
                  return (
                    <div key={element.name} className="group-form__element">
                      <label className="group-form__label" htmlFor={element.name}>
                        {element.label}
                      </label>
                      <textarea
                        className="group-form__textarea"
                        id={element.name}
                        value={element.value}
                        onChange={(e) => element.onChangeValue({ [element.name]: e.target.value })}
                        placeholder={element.placeholder}
                      />
                    </div>
                  )
                case 'date-picker':
                  return (
                    <div key={element.name} className="group-form__element">
                      <label className="group-form__label" htmlFor={element.name}>
                        {element.label}
                      </label>
                      <input
                        className="group-form__input"
                        id={element.name}
                        type="date"
                        value={element.value}
                        onChange={(e) => element.onChangeValue({ [element.name]: e.target.value })}
                      />
                    </div>
                  )
                case 'checkbox':
                  return (
                    <div key={element.name} className="group-form__element">
                      <label className="group-form__label">
                        <input
                          className="group-form__checkbox"
                          type="checkbox"
                          checked={element.value}
                          onChange={(e) => element.onChangeValue({ [element.name]: e.target.checked })}
                        />
                        {element.label}
                      </label>
                    </div>
                  )
                case 'file':
                  return (
                    <div key={element.name} className="group-form__element">
                      <label className="group-form__label" htmlFor={element.name}>
                        {element.label}
                      </label>
                      <input
                        className="group-form__file-input"
                        id={element.name}
                        type="file"
                        accept={element.accept}
                        onChange={(e) => {
                          if (e.target.files?.[0]) {
                            element.onChangeValue({ [element.name]: e.target.files[0] })
                          }
                        }}
                      />
                    </div>
                  )
                default:
                  return null
              }
            })}
          </div>

          <div className="grouform__actionsp-">
            <button type="submit" className="group-form__submit">
              Submit
            </button>
          </div>
        </form>
      </div>

    </div>
  )
}

// WaterLogForm Component
export const WaterLogForm = () => {
  const [currentTheme, setCurrentTheme] = useState('light')
  const [formData, setFormData] = useState({
    waterSource: "",
    quantity: "",
    date: "",
    remarks: "",
    isFiltered: false,
    profilePicture: null as File | null,
    documentFile: null as File | null
  })

  const handleChange = (updatedField: Record<string, any>) => {
    setFormData(prev => ({ ...prev, ...updatedField }))
  }

  const handleSubmit = () => {
    const formDataToSend = new FormData()
    formDataToSend.append('waterSource', formData.waterSource)
    formDataToSend.append('quantity', formData.quantity)
    formDataToSend.append('date', formData.date)
    formDataToSend.append('remarks', formData.remarks)
    formDataToSend.append('isFiltered', String(formData.isFiltered))
    if (formData.profilePicture) formDataToSend.append('profilePicture', formData.profilePicture)
    if (formData.documentFile) formDataToSend.append('documentFile', formData.documentFile)

    console.log("Form Data:", Object.fromEntries(formDataToSend))
    // Add your API call here
  }

  const formElements: GroupFormItemProps[] = [
    {
      name: 'waterSource',
      label: 'Water Source',
      value: formData.waterSource,
      elementType: 'input',
      type: 'text',
      onChangeValue: handleChange,
      placeholder: 'Enter water source'
    },
    {
      name: 'quantity',
      label: 'Quantity (liters)',
      value: formData.quantity,
      elementType: 'input',
      type: 'number',
      onChangeValue: handleChange,
      placeholder: 'Enter quantity'
    },
    {
      name: 'date',
      label: 'Date of Entry',
      value: formData.date,
      elementType: 'date-picker',
      onChangeValue: handleChange
    },
    {
      name: 'remarks',
      label: 'Remarks',
      value: formData.remarks,
      elementType: 'text-area',
      onChangeValue: handleChange,
      placeholder: 'Optional remarks'
    },
    {
      name: 'isFiltered',
      label: 'Is Water Filtered?',
      value: formData.isFiltered,
      elementType: 'checkbox',
      onChangeValue: handleChange
    },
    {
      name: 'profilePicture',
      label: 'Profile Picture',
      value: formData.profilePicture,
      elementType: 'file',
      onChangeValue: handleChange,
      accept: 'image/*'
    },
    {
      name: 'documentFile',
      label: 'Attach Document',
      value: formData.documentFile,
      elementType: 'file',
      onChangeValue: handleChange,
      accept: '.pdf,.doc,.docx'
    }
  ]


  return (
    <GroupForm
      title="Water Log Entry"
      childElements={formElements}
      onSubmit={handleSubmit}
      currentTheme={currentTheme}
      setCurrentTheme={setCurrentTheme}
    />
  )
}

export default WaterLogForm