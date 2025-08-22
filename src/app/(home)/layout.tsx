interface LayoutPorps {
    children: React.ReactNode;
}

const Layout = ({ children}: LayoutPorps) => {
    return(
        <div>
            {children}
        </div>
    )
}

export default Layout;