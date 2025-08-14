import { useEffect, useState } from 'react';
import type { Log } from '../../utils/types';
import './styles.css';
import { API_URL } from '../../utils/constants';

export default function Home() {
    const [logsRows, setLogsRows] = useState<Log[]>([]);

    useEffect(() => {
        (async () => {
            try {
                const FIRST_LOGS = 12;
                const response = await fetch(API_URL + 'api/logs/' + FIRST_LOGS);
                const rows = await response.json();
                const logs = rows.length ? rows : [];
                setLogsRows(logs);
            } catch (e) {
                console.error(e);
            }
        })();
    }, [])

    function buildRows() {
        return logsRows.map((row: Log, indx) => {
            return (
                <tr key={indx}>
                    <th scope="row">{indx}</th>
                    <td>{String(row.user_id)}</td>
                    <td>{String(row.timestamp)}</td>
                    <td>{String(row.action)}</td>
                    <td>{String(row?.metadata?.page)}</td>
                    <td>{String(row?.metadata?.duration)}</td>
                </tr>
            )
        })
    }

    return (
        <div>
            <div className="px-2 py-2 border-bottom">
                <p className="mb-2 fw-semibold medium">
                    First 12 entries of dataframe:
                </p>
            </div>

            {/* Table */}
            <div className="table-responsive">
                <table className="table table-hover align-middle">
                    <thead className="table-light">
                        <tr>
                            <th scope="col"></th>
                            <th scope="col">user_id</th>
                            <th scope="col">timestamp</th>
                            <th scope="col">action</th>
                            <th scope="col">metadata:page</th>
                            <th scope="col">metadata:duration</th>
                        </tr>
                    </thead>
                    <tbody>
                        {buildRows()}
                    </tbody>
                </table>
            </div>
        </div>

    )
} 