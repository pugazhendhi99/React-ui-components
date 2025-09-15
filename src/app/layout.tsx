import { BaseContainer } from "../components/organisms/BaseContainer";
import "../styles/global.scss";


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex">
        <BaseContainer>{children}</BaseContainer>
        { /* <Sidebar />
        <main className="flex-1 p-6">{children}</main> */}
      </body>
    </html>
  );
}