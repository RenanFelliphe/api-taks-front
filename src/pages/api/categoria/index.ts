import { NextApiRequest, NextApiResponse } from 'next'
import { db } from '../../../connection/index'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {

    try {
        const selectCategoria = await db('categoria')
        
        return (res.status(200).json(selectCategoria))
    } catch(error){
        return (res.status(500).json({message: "Tabela Não Encontrada"}))
    }
}