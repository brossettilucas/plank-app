export interface UserSummaryInput {
    user_id: number;
    start_time?: Date;
    end_time?: Date;
}

type Frequency = {
    field: string;
    total: number;
}

export interface UserSummaryOutput {
    avgDuration: number;
    mostFrequentAction: {
        frequency: Frequency
    };
    mostFrequentPage: {
        frequency: Frequency
    };
    total: number;
}

export interface Log {
    user_id: number | undefined;
    timestamp: Date | undefined;
    action: string | undefined;
    metadata: {
        page: string,
        duration: number
    } | undefined
}

export interface ActionTrendsOutput {
    user_id: number | undefined,
    action: string | undefined,
    count: number | undefined
};

export type UserSummaryInputTypes = "user_id" | "start_time" | "end_time";