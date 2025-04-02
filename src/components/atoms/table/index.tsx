"use client";

import { useEffect, useMemo, useState, useRef } from "react";
import logo from "../../../../public/assets/logo.svg";
import { ImageView } from "../../../components/atoms";
import { TableProps, TableHeaderProps } from "../../../props";
import { MAX_TABLE_ITEMS } from "../../../utils/constants";
import "./style.scss";

export const Table = <T extends { id?: string; [key: string]: any }>({
    tableHeaders = [],
    tableItems = [],
    wrapperClass,
    onClickToRoute,
    paginationWrapperClass,
    tableClassName,
}: TableProps<T>) => {
    const [curPage, setCurPage] = useState(1);
    const tableContainerRef = useRef<HTMLDivElement | null>(null);
    
    const rowKeys = useMemo(() => tableHeaders.map(({ rowKey }) => rowKey), [tableHeaders]);
    const totalItems = tableItems.length;
    const totalPages = useMemo(() => Math.ceil(totalItems / MAX_TABLE_ITEMS), [totalItems]);
    
    const tableCurrentItems = useMemo(() => {
        const startIdx = (curPage - 1) * MAX_TABLE_ITEMS;
        return tableItems.slice(startIdx, startIdx + MAX_TABLE_ITEMS);
    }, [curPage, tableItems]);

    useEffect(() => setCurPage(1), [tableItems]);

    useEffect(() => {
        const handleScroll = () => {
            if (!tableContainerRef.current) return;
            const { scrollTop, scrollLeft } = tableContainerRef.current;
            const firstCell = tableContainerRef.current.querySelector("th:first-child, td:first-child") as HTMLElement;
            if (firstCell) {
                firstCell.style.zIndex = scrollLeft > 0 ? "2" : scrollTop > 0 ? "2" : "1";
            }
        };
        tableContainerRef.current?.addEventListener("scroll", handleScroll);
        return () => tableContainerRef.current?.removeEventListener("scroll", handleScroll);
    }, []);

    const renderHeader = ({ title }: TableHeaderProps) => <th key={title} className="semi-bold">{title}</th>;

    const renderCell = (item: T, key: string, index: number) => (
        <td key={index}>
            {item[key]}
            {index === rowKeys.length - 1 && onClickToRoute && (
                <ImageView
                    src={logo}
                    alt="next-arrow"
                    imgSize={24}
                    wrapperClass="right-arrow"
                    onClick={() => onClickToRoute?.(item.id)}
                />
            )}
        </td>
    );

    const renderRow = (item: T, index: number) => <tr key={index}>{rowKeys.map((key, i) => renderCell(item, key, i))}</tr>;

    const renderPage = (page: number | "prev" | "next", index: number) => (
        <li
            key={index}
            className={
                page === "prev" && curPage === 1 ? "disabled-page" :
                page === "next" && curPage === totalPages ? "disabled-page" :
                curPage === page ? "selected-page flex" : "page flex"
            }
            onClick={() => typeof page === "number" ? setCurPage(page) : page === "prev" ? setCurPage(Math.max(1, curPage - 1)) : setCurPage(Math.min(totalPages, curPage + 1))}
        >
            {typeof page === "number" ? page : <ImageView src={logo} imgSize={24} alt={page} wrapperClass={`arrow-${page}`} />}
        </li>
    );

    const paginationPages = useMemo(() => {
        if (totalPages <= 4) return Array.from({ length: totalPages }, (_, i) => i + 1);
        if (curPage <= 2) return [1, 2, 3, 4];
        if (totalPages - curPage <= 2) return [totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
        return [curPage - 1, curPage, curPage + 1, curPage + 2];
    }, [curPage, totalPages]);

    return (
        <div ref={tableContainerRef} className={wrapperClass}>
            <table className={tableClassName}>
                <thead>
                    <tr className="title">{tableHeaders.map(renderHeader)}</tr>
                </thead>
                <tbody>{tableCurrentItems.map(renderRow)}</tbody>
            </table>
            {totalItems === 0 && <h4 className="no-data-placeholder">No Data Found!</h4>}

            <section className={`page-wrapper ${paginationWrapperClass} flex-sb-center`}>
                <p>Displaying <small className="count">{(curPage - 1) * MAX_TABLE_ITEMS + 1} - {Math.min(curPage * MAX_TABLE_ITEMS, totalItems)}</small> of {totalItems} items</p>
                <section className="flex page-count-wrapper">
                    <ul className="page-navigate-wrapper flex">
                        {renderPage("prev", -1)}
                        {paginationPages.map((page, i) => renderPage(page, i))}
                        {renderPage("next", -2)}
                    </ul>
                    <section className="flex count-wrapper">
                        <small className="active-page">{curPage}</small>
                        <small>of {totalPages} Pages</small>
                    </section>
                </section>
            </section>
        </div>
    );
};
