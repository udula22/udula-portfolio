import Navbar from './Navbar.jsx'

// "children" = whatever is placed between <MainLayout> and </MainLayout>
export default function MainLayout({ children }) {
    return (
        <>
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-coral focus:px-5 focus:py-3 focus:font-semibold focus:text-on-coral"
            >
                Skip to content
            </a>
            <Navbar />
            <main id="main">{children}</main>
        </>
    )
}