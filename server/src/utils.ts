export function getAverageAndFrequency(
    array: any[],
    valuesObjective: { [key: string]: 'avg' | 'frequency' },
    getFunctions: { [key: string]: (obj: any) => number | string }
) {
    const keys = Object.keys(valuesObjective);
    const analyticsMap = array.reduce((acc, value) => {
        keys.forEach((key: string) => {
            const fieldValue = getFunctions[key](value);
            const goal = valuesObjective[key];
            const identifier = key + '&' + goal;
            switch (goal) {
                case 'avg':
                    if (!acc[identifier]) {
                        acc[identifier] = {
                            count: 1,
                            sum: fieldValue,
                            avg: fieldValue
                        };
                    } else {
                        acc[identifier].count += 1;
                        acc[identifier].sum += fieldValue;
                        acc[identifier].avg = acc[identifier].sum / acc[identifier].count;
                    }
                    break;
                case 'frequency':
                    if (!acc[identifier]) {
                        acc[identifier] = {
                            map: {} as Record<string, number>,
                            max: {} as Record<'field' | 'total', string | number>
                        };
                        acc[identifier].map[fieldValue] = 1;
                        acc[identifier].max['field'] = fieldValue;
                        acc[identifier].max['total'] = 1;

                    } else {
                        if (acc[identifier].map[fieldValue]) {
                            acc[identifier].map[fieldValue] += 1;
                            if (acc[identifier].map[fieldValue] > acc[identifier].max['total']) {
                                acc[identifier].max['field'] = fieldValue;
                                acc[identifier].max['total'] = acc[identifier].map[fieldValue];
                            }
                        } else {
                            acc[identifier].map[fieldValue] = 1;
                        }
                    }

                    break;
                default:
                    break;
            }
        });
        return acc;
    }, {});

    return Object.keys(analyticsMap).reduce((acc, identifier: string) => {
        const [field, goal] = identifier.split('&');
        const value = analyticsMap[identifier];
        if (!acc[field]) {
            acc[field] = {};
        }
        acc[field][goal] = value.max ?? value.avg;
        return acc;
    }, {} as Record<string, Record<string, string | number>>);

}

export function getTrendsFrequency(
    array: any[],
    topValues: number
) {
    const trends = array.reduce((acc, value) => {
        const key = [value['user_id'], value['action']].join('|');
        acc.set(key, (acc.get(key) || 0) + 1);
        return acc;
    }, new Map());

    const topTrends = [...trends.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, topValues)
        .map(([key, count]) => {
            const [user_id, action] = key.split('|');
            return { user_id, action, count };
        });

    return topTrends;
}