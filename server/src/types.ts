export interface UserData {
    user_id: number;
    timestamp: Date;
    action: string;
    metadata: {
        page: string,
        duration: number
    } | string
}

export interface Store {
    UserLogs: UserData[];
}