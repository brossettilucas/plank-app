import { Request, Response } from "express"
import store from "../store";

const isValidInteger = (str: string) => /^-?\d+$/.test(str);

export const getLogsCount = (req: Request, res: Response) => {
    return res.json([...store.UserLogs].length)
}

export const getLogsLength = (req: Request, res: Response) => {
    const lengthStr = req.params.length;
    if (!isValidInteger(lengthStr)) {
        return res.status(400).json("Not a valid number");
    }
    const length = Number(lengthStr);

    if (length > store.UserLogs.length) {
        return res.status(400).json(
            { error: "Out of bounds. UserLogs length: " + store.UserLogs.length }
        );
    }

    return res.status(200).json(store.UserLogs.slice(0, length));
}