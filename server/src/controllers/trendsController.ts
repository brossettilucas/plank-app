import { Request, Response } from "express";
import store from "../store";
import { getTrendsFrequency } from "../utils";
import { UserData } from "../types";

export const getTopTrends = (req: Request, res: Response) => {
    const start_time = req.params.start_time;
    const end_time = req.params.end_time;

    const buildDate = (dateStr: string) => new Date(dateStr);
    const isValidDate = (dateStr: string) => !isNaN(buildDate(dateStr).getTime());
    const filterLogs = (log: UserData) =>
        (isValidDate(start_time) ? log.timestamp >= buildDate(start_time) : true) &&
        (isValidDate(end_time) ? log.timestamp <= buildDate(end_time) : true);

    const trends = getTrendsFrequency((isValidDate(start_time) || isValidDate(end_time) ? store.UserLogs.filter(filterLogs) : store.UserLogs), 3);
    res.json(trends);
}