import Sidebar from "../Sidebar";
import './style.scss';



export function BaseContainer({ children }) {
    return (
      <div className="base-container">
        <Sidebar />
        <main className="main-content">{children}</main>
      </div>
    );
  }