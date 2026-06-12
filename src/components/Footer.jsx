export default function Footer({ children }) {
    return (
        <footer className='container flex justify-between items-center bg-gray-900 text-white p-10'>
            {children}
        </footer>
    )
}
