import { Request, Response } from "express";
import store from "../store";
import { getAverageAndFrequency } from "../utils";


const isValidInteger = (str: string) => /^-?\d+$/.test(str);

export const getSummary = (req: Request, res: Response) => {
    return res.json('summary')
}

export const getSummaryForUserID = (req : Request, res : Response) => {
    if (!isValidInteger(req.params.userId)) {
        return res.status(400).json('Not a valid number.').end();
    }
    const userId = Number(req.params.userId);

    try {
        // TODO : validar timestamps
        // . . .

        const startTime = new Date(req.params.startTime || '');
        const endTime = new Date(req.params.endTime || '');

        const checkDate = (date: Date, start?: Date, end?: Date) => {
            if (start && end) {
                return date >= start && date <= end;
            } else if (start) {
                return date >= start;
            } else if (end) {
                return date <= end;
            } else {
                return true;
            }
        }

        const filteredLogs = store.UserLogs.filter(log => {
            return log.user_id === userId /* && checkDate(new Date(log.timestamp), startTime, endTime) */
        });

        const objectivesMap: { [key: string]: "frequency" | "avg"; } = {
            action: "frequency",
            page: "frequency",
            duration: "avg"
        };

        const getObjectivesFunctions = {
            'action': (obj: any) => obj.action,
            'page': (obj: any) => obj?.metadata?.page,
            'duration': (obj: any) => obj?.metadata?.duration,
        }

        const analyticsResults = getAverageAndFrequency(filteredLogs, objectivesMap, getObjectivesFunctions);
        const analyticsResponse = {
            total: filteredLogs.length,
            mostFrequentAction: analyticsResults.action,
            mostFrequentPage: analyticsResults.page,
            avgDuration: analyticsResults.duration.avg,
        }

        return res.status(200).json(analyticsResponse);

    } catch (e) {
        return res.status(400).json(e);
    }
}