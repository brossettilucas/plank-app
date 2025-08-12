import { Request, Response } from "express";
import store from "../store";
import { getTrendsFrequency } from "../utils";

export const getTrendsTest = (req: Request, res: Response) => {
    return res.json([
        { 'nome': 'lucas' },
        { 'nome': 'abobra' },
        { 'nome': 'guitarra' }
    ])
}

export const getTopTrends = (req : Request, res: Response) => {
    const trends = getTrendsFrequency(store.UserLogs,3);
    res.json(trends);
}