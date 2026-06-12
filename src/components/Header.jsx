export default function Header({
    title = "Titulo para site",
    menu = "Menu para a pagina",
    links = "Links para a pagina"
}){
    return (
        <header className="bg-amber-200 flex justify-between items-center p-4">
            <div className="font-semibold text-3xl">
                {title}
            </div>
            <div>
                {menu}
            </div>
            <div>
                {links}
            </div>
        </header>
    )
}


