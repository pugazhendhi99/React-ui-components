import {useContext} from "react"
import {NotifyContext, PageLoaderContext, DialogContext, PopupContext, SingletonContext} from "../contexts";

export const useNotifyPopup = () => useContext(NotifyContext)
export const usePageLoader = () => useContext(PageLoaderContext)
export const usePopup = () => useContext(PopupContext)
export const useDialog = () => useContext(DialogContext)
export const useSingleton = () => useContext(SingletonContext)
