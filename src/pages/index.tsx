import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "../components/Header";
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod"
import { useEffect, useState } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ZTaskSchema = z.object({
  titulo:
    z.string().
      min(3, "O título deve ter ao menos 3 caracteres")
  ,
  descricao:
    z.string().
      min(3, "A descrição deve ter ao menos 3 caracteres")
  ,
  status:
    z.string().
      transform((val) => (val === "" ? undefined : val)).
      default("Incompleto")
  ,
  prioridade:
    z.string().
      transform((val) => (val === "" ? undefined : val)).
      default("Baixa")
  ,
  categoria:
    z.string().
      transform((val) => (val === "" ? undefined : val)).
      default("Indefinida")
})

type ZTaskFormInput = z.input<typeof ZTaskSchema>
type ZTaskFormOutput = z.output<typeof ZTaskSchema>

export default function Home() {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ZTaskFormInput, any, ZTaskFormOutput>({
    resolver: zodResolver(ZTaskSchema)
  })

  const [prioridade, setPrioridade] = useState([])
  const [status, setStatus] = useState([])
  const [categoria, setCategoria] = useState([])

  useEffect(() => {
    const fetchFunction = async () => {
      try {
        const prioridade = await fetch('http://localhost:3000/api/prioridade')
        const prioridadeResponse = await prioridade.json()

        const categoria = await fetch('http://localhost:3000/api/categoria')
        const categoriaResponse = await categoria.json()

        const status = await fetch('http://localhost:3000/api/status')
        const statusResponse = await status.json()

        setPrioridade(prioridadeResponse)
        setStatus(statusResponse)
        setCategoria(categoriaResponse)
      } catch (error) {
        return (console.log("Deu erro em algum dos fetch"))
      }
    }

    fetchFunction()
  }, [])

  const submitForm = (data: ZTaskFormOutput) => {
    console.log(data)
  }

  return (
    <>
      <Header></Header>
      <main className="bg-zinc-100 p-5 md:pt-25 pt-50 w-full md:min-h-screen text-black flex flex-col md:flex-row items-center justify-top md:justify-center gap-5">
        <div className="border border-zinc-300 rounded-xl p-10 flex flex-col gap-5 justify-top w-full md:w-230 md:min-h-150 md:h-[85%] min-h-50">
          <div className="flex gap-10 items-baseline justify-between w-full">
            <h1 className="font-bold text-[1.2rem]">Tarefas</h1>
            <p className="text-slate-500 text-[1rem]">{'0'} encontrada(s)</p>
          </div>
          <div>
            <ol className="list-disc w-full py-2 px-5">
              <li>Exemplo de lista</li>
            </ol>
          </div>
        </div>

        <div className="bg-white border border-zinc-300 rounded-xl px-10 py-16 flex flex-col items-center justify-top w-full md:w-150 md:min-h-10 md:h-[85%]">
          <form onSubmit={handleSubmit(submitForm)} className="flex flex-col gap-7 w-full">
            <div>
              <h1 className="font-bold text-[1.2rem]">Nova Tarefa</h1>
              <p className="text-slate-500">Envia um POST /task para a API.</p>
            </div>

            <div className="relative flex flex-col gap-1">
              <div className="flex gap-1 pl-1">
                <label htmlFor="inputTitulo" className="font-bold text-[.9rem] text-black">Título</label>
                <span className="text-[1rem] text-red-500">*</span>
              </div>
              <input type="text" id="inputTitulo" {...register("titulo")} placeholder="Ex: Estudar HTML" className="text-[.9rem] outline-none text-slate-500 border border-zinc-300 rounded-md px-5 py-1 w-full" />
              {errors.titulo && (<p className="text-[.8rem] text-red-600"> {errors.titulo.message} </p>)}
            </div>

            <div className="relative flex flex-col gap-1">
              <div className="flex gap-1 pl-1">
                <label htmlFor="inputDescricao" className="font-bold text-[.9rem] text-black">Descrição</label>
              </div>
              <textarea id="inputDescricao" {...register("descricao")} placeholder="Detalhe o que precisa ser feito" className="text-[.9rem] outline-none text-slate-500 border border-zinc-300 rounded-md min-h-30 px-5 py-1 w-full" />
              {errors.descricao && (<p className="text-[.8rem] text-red-600"> {errors.descricao.message} </p>)}
            </div>

            <div className="flex md:gap-20 md:flex-row flex-col gap-5 w-full items-center justify-between">
              <div className="flex flex-col text-[.9rem] w-full gap-1">
                <label htmlFor="selectStatus" className="font-bold text-[.9rem] text-black">Status</label>
                <select id="selectStatus" {...register("status")} className="text-slate-500 border border-zinc-300 rounded-md py-1 w-full">
                  <option value="">Selecione...</option>
                  {
                    status.map((item) =>
                      <option key={item.idStatus} value={item.idStatus}>{item.valorStatus}</option>
                    )
                  }
                </select>
              </div>
              <div className="flex flex-col text-[.9rem] w-full gap-1">
                <label htmlFor="selectPrioridade" className="font-bold text-[.9rem] text-black">Prioridade</label>
                <select id="selectPrioridade" {...register("prioridade")} className="text-slate-500 border border-zinc-300 rounded-md py-1 w-full">
                  <option value="">Selecione...</option>
                  <option value="1">Opção 1</option>
                  <option value="2">Opção 2</option>
                  <option value="3">Opção 3</option>
                </select>
              </div>
              <div className="flex flex-col text-[.9rem] w-full gap-1">
                <label htmlFor="selectCategoria" className="font-bold text-[.9rem] text-black">Categoria</label>
                <select id="selectCategoria" {...register("categoria")} className="text-slate-500 border border-zinc-300 rounded-md py-1 w-full ">
                  <option value="">Selecione...</option>
                  <option value="1">Opção 1</option>
                  <option value="2">Opção 2</option>
                  <option value="3">Opção 3</option>
                </select>
              </div>
            </div>

            <button type="submit" className="border font-bold cursor-pointer text-white bg-teal-500 rounded-xl w-full py-2 hover:bg-teal-600 hover:text-teal-400 hover:border-teal-300 transition-all duration-200 ease-in-out hover:transition-all hover:duration-200 hover:ease-in-out"> Criar Tarefa </button>
          </form>
        </div>
      </main>
    </>
  );
}
