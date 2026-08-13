export function Header() {

    const apiURL = 'https://localhost:5000'
    let apiStatus = 'Online / Conectado'

    // (apiStatus) ?  'Online / Conectado' : 'Offline / Desconectado'

    return (
        <>
            <header className="fixed top-0 left-0 flex flex-col flex-wrap items-center justify-center md:justify-between py-5 px-10 gap-3 w-full h-fit md:h-25 border-b border-zinc-300 bg-white text-black
                    md:flex-row md:gap-8">
                <div className="flex flex-col gap-0">
                    <h1 className="font-bold text-[1.3rem]">Gerenciador de Tarefas</h1>
                    <p className="text-gray-400 text-[.9rem]">Consumindo a API REST em <span className="bg-zinc-200 font-bold px-2 py-1 rounded-lg">{apiURL}</span></p>
                </div>
                <div className="flex flex-row gap-5 flex-wrap">
                    <ol className={`list-disc whitespace-nowrap text-[.9rem] flex items-center ${apiStatus == 'Online / Conectado' ? 'h-fit bg-green-200 border-green-300 text-green-700' : 'bg-red-200 border-red-300 text-red-700'} font-bold rounded-xl border w-fit pl-8 pr-4 py-1`}><li>Api {apiStatus}</li></ol>
                    <button className="h-fit border border-zinc-300 text-[.9rem] text-zinc-500 rounded-xl w-fit px-5 py-1 cursor-pointer hover:bg-green-200 hover:text-green-700 hover:border-green-300 transition-all duration-200 ease-in-out hover:transition-all hover:duration-200 hover:ease-in-out"> Recarregar </button>
                </div>
            </header>
        </>
    )
}