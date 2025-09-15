'use client';
import { useEffect, useState, MouseEvent } from "react";
import logo from "../../../../public/logo.svg";
import { ImageView, Button } from "../../atoms";
import { IPopup } from "../../../props";
import "./styles.scss";

export const Popup = ({
  title,
  message,
  primaryButton,
  secondaryButton,
  onClickPrimary,
  onClickSecondary,
  leadingIcon,
  closeIcon = true,
  buttonType = "default",
  isClosable = true,
  isTooDark = false,
  children,
  type = "dialog",
}: IPopup) => {
  const [animate, setAnimate] = useState("");

  useEffect(() => {
    if (children || message) document.body.style.overflow = "hidden";
    else document.body.style.removeProperty("overflow");
  }, [children, message]);

  const handleContentClick = (e: MouseEvent<HTMLDivElement>) => e.stopPropagation();

  const hideWithAnimation = () => {
    setAnimate("hide-animate");
    setTimeout(() => {
      setAnimate("");
    }, 400);
  };

  const onPrimary = () => {
    if (onClickPrimary) onClickPrimary();
    hideWithAnimation();
  };

  const onSecondary = () => {
    if (onClickSecondary) onClickSecondary();
    hideWithAnimation();
  };

  const modalType = message || type === "dialog" ? "dialog" : "popover";

  return children || message ? (
    <div className={`popup-container blur flex-center ${isTooDark ? "is_too_dark" : ""}`}>
      {modalType === "dialog" ? (
        <div className="alert-popup flex-column">
          {message && (
            <section className="popup-message">
              <div className="popup-content">
                {leadingIcon && <ImageView src={leadingIcon} alt="icon" imgSize={20} />}
                <h4 className="medium content-text">{title}</h4>
                {closeIcon && (
                  <ImageView
                    src={logo}
                    alt="close-icon"
                    wrapperClass="close-icon"
                    onClick={hideWithAnimation}
                    imgSize={20}
                  />
                )}
              </div>
              <h5 className="regular content-text">{message}</h5>
            </section>
          )}
          <div className="button-group">
            {secondaryButton && (
              <Button wrapperClass="secondary-button" buttonType="outlined" onClick={onSecondary}>
                {secondaryButton}
              </Button>
            )}
            {primaryButton && (
              <Button wrapperClass="secondary-button" buttonType={buttonType} onClick={onPrimary}>
                {primaryButton}
              </Button>
            )}
          </div>
        </div>
      ) : (
        <div className={`${animate} modal-content`} onClick={handleContentClick}>
          {isClosable && (
            <div className="close-popup">
              {title && <h4 className="heading semi-bold">{title}</h4>}
              {closeIcon && (
                <ImageView src={logo} alt="close-icon" onClick={hideWithAnimation} imgSize={20} />
              )}
            </div>
          )}
          {children}
        </div>
      )}
    </div>
  ) : null;
};