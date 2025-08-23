import { HomeLayout } from "@/modules/home/ui/layouts/home-layout";

interface LayoutPorps {
    children: React.ReactNode;
}

const Layout = ({ children}: LayoutPorps) => {
    return(
        <HomeLayout>
            {children}
        </HomeLayout>
    )
}

export default Layout;