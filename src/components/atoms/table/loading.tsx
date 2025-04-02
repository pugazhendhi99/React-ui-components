// "use client"

// import "./styles.css"

// export const TableSkeleton = () => {
//     const COLUMN_COUNT = 4

//     return (
//         <div className="table-container">
//             <table>
//                 <thead>
//                     <tr className="table-header">
//                         {Array.from({ length: COLUMN_COUNT }).map((_, index) => (
//                             <th key={index} className="skeleton-header anim-skeleton"></th>
//                         ))}
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {Array.from({ length: 5 }).map((_, rowIndex) => (
//                         <tr key={rowIndex}>
//                             {Array.from({ length: COLUMN_COUNT }).map((_, colIndex) => (
//                                 <td key={colIndex} className="skeleton-cell anim-skeleton"></td>
//                             ))}
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     )
// }
