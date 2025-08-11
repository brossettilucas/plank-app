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