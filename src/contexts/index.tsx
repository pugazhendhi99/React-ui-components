/* eslint-disable no-empty-function */
import {createContext} from "react"
import {ISingleton} from "model"
import {INotifyPopup, PopupProps, DialogProps, PageLoaderProps} from "../props"

export const PopupContext = createContext<PopupProps>({
    popup: {
        children: null,
        primaryButton: "",
        message: "",
        title: "",
        heading: "",
        secondaryButton: "",
        onClickPrimary: () => {},
        onClickSecondary: () => {},
        type: "popover",
        closeIcon: true,
        leadingIcon: "",
    },
    togglePopup: () => {},
    closable: true,
})

export const NotifyContext = createContext<INotifyPopup>({
    notify: {
        type: "information",
        title: "",
        ctaText: "",
        description: "",
        onClickCta: () => {},
    },
    toggleNotify: () => {},
})

export const PageLoaderContext = createContext<PageLoaderProps>({
    togglePageLoader: () => {},
})

export const DialogContext = createContext<DialogProps>({
    showDialog: false,
    toggleDialog: () => {},
})

export const SingletonContext = createContext<ISingleton>({
    token: null,
    userRole: null,
    adminApartments: [],
    profile: null,
    isApartmentAdmin: false,
    isVendor: false,
    isAdmin: false,
    isVendorAdmin: false,
    tokenData: null,
    updateToken: () => {},
    onSwitchApartment: () => {},
    logout: () => {},
    deviceConfiguration: null,
    setDeviceConfiguration: () => {},
})
