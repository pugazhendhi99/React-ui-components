'use client';

import { useRouter } from 'next/navigation';
import logo from '../../../../public/logo.svg';
import { DropDown, TextField, ImageView, Tabs, Button } from '../../../components/atoms';
import { PageContainerProps } from '../../../props';
import './styles.scss';

export const PageContainer = ({
    title,
    searchPlaceHolder = 'Search',
    searchText,
    showBack = false,
    filterItems,
    value,
    name,
    selIndex,
    tabs,
    onClickTab,
    onChangeFilter,
    onChangeSearch,
    headerLabel,
    searchWrapper,
    children,
    buttonText,
    onClickButton,
    buttonChildren,
}: PageContainerProps) => {
    const { back } = useRouter();

    return (
        <div className="page-container">
            <section className="flex-sb-center page-content-wrapper">
                <section className="back-arrow-wrapper flex">
                    {showBack && (
                        <ImageView
                            src={logo}
                            alt="back-arrow"
                            onClick={back}
                            wrapperClass="back-arrow"
                        />
                    )}
                    <h3 className="medium header-name">{title}</h3>
                </section>
                <section className="content-wrapper flex">
                    {searchText && onChangeSearch && (
                        <TextField
                            wrapperClass={`wrapper-text-field ${searchWrapper}`}
                            leadingIcon={logo}
                            placeholder={searchText}
                            onChangeData={onChangeSearch}
                            label={searchPlaceHolder}
                        />
                    )}
                    {filterItems && (
                        <DropDown
                            wrapperClass="subheader-dropdown"
                            onChangeData={onChangeFilter!}
                            options={filterItems}
                            label={headerLabel!}
                            name={name}
                            selected={value}
                            image={logo}
                        />
                    )}
                    {buttonChildren}
                    {buttonText && onClickButton && (
                        <Button leadingIcon={logo} onClick={onClickButton}>
                            {buttonText}
                        </Button>
                    )}
                </section>
            </section>
            {tabs && <Tabs selIndex={selIndex} tabs={tabs} onClickTab={onClickTab} />}
            <section className={tabs ? 'page-container-child-tab' : 'page-container-child'}>{children}</section>
        </div>
    );
};

export default PageContainer;
