import { Request, Response } from "express";
import store from "../store";

export const getTrendsTest = (req: Request, res: Response) => {
    return res.json([
        { 'nome': 'lucas' },
        { 'nome': 'abobra' },
        { 'nome': 'guitarra' }
    ])
}