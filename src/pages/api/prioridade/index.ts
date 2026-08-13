import { NextApiRequest, NextApiResponse } from 'next'
import { db } from '../../../connection/index'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    try {
        const selectPrioridade = await db('prioridade')
        return (res.status(200)).json(selectPrioridade)

    } catch (error) {
        return (res.status(500).json({ message: "Tabela não encontrada" }))
        
    }
}