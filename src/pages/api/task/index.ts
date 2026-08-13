import { NextApiRequest, NextApiResponse } from 'next'
import { db } from '../../../connection/index'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {

    return (res.status(200).json({ message: "Tá funcionando" }))
}