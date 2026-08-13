import { NextApiRequest, NextApiResponse } from 'next'
import { db } from '../../../connection/index'
import crypto from 'crypto'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {

    if (req.method === 'GET') {
        try {

            const selectTask = await db.select('task.idTask', 'task.titulo', 'task.descricao', 'task.data_criacao', 'task.data_delecao', 'task.data_inicio', 'status.valorStatus', 'categoria.valorCategoria', 'prioridade.valorPrioridade').from('task')
                .leftJoin('prioridade', 'task.idPrioridade', 'prioridade.idPrioridade')
                .leftJoin('categoria', 'task.idCategoria', 'categoria.idCategoria')
                .leftJoin('status', 'task.idStatus', 'status.idStatus')

            return (res.status(200).json(selectTask))

        } catch (error) {
            return (res.status(500).json({ message: "Tabela Não Encontrada" }))
        }

    } else if (req.method === 'POST') {
        const task = req.body

        try {

            await db('task').insert({
                'idTask': crypto.randomUUID(),
                'data_inicio': new Date(), 
                'titulo': task.titulo,
                'descricao': task.descricao,
                'idCategoria': task.categoria,
                'idStatus': task.status,
                'idPrioridade': task.prioridade
            })

            return (res.status(201).json({
                message: "Operação realizada com sucesso",
                task
            }))

        } catch (error) {
            return (res.status(500).json({ error }))
        }

    } else {
        return (res.status(405).json({ message: "Método não permitido" }))
    }
}