import Bar from "./bar";
import Foot from "./foorer";
import { Outlet } from "react-router-dom";

export function PageLayout({ children }: { children: React.ReactNode }) {
    return (
        <main>
            <div className="stars">
                <div className="corner top left"></div>
                <div className="corner top right"></div>
                <div className="corner bottom left"></div>
                <div className="corner bottom right"></div>
                {children}
                <span className="stars-b"></span>
            </div>
        </main>
    );
}

export default function Layout() {
    return <>
        <Bar />
        <PageLayout>
            <Outlet />
        </PageLayout>
        <Foot />
    </>;
}
