import express from 'express';
import cors from 'cors';
import { parse } from 'csv-parse/sync';

import logRoutes from './routes/logsRoutes';
import summaryRoutes from './routes/summaryRoutes';
import trendsRoutes from './routes/trendsRoutes';
import store from './store';
import { UserData } from './types';

const app = express();
app.use(cors());
app.use(express.json());


let isLoading = false;

app.use('/api', logRoutes);
app.use('/api', summaryRoutes);
app.use('/api', trendsRoutes);

const PORT = 5000;
(async () => {
  await loadData();
  app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
})();


async function loadData() {
  // Ensures load function is loaded only once
  if (store.UserLogs.length) return;
  if (isLoading) throw new Error('Loading already in progress');
  isLoading = true;
  try {
    const CSV_URL = 'https://cdn.prod.website-files.com/634d5c356b8adeff5a7c6393/6884a1f50007bdc0d663422c_activities.csv';

    const response = await fetch(CSV_URL);
    if (!response.ok) {
      throw `Failed to fetch CSV: ${response.statusText}`;
    }
    const csvText = await response.text();
    const fixedCsv = csvText.replace(
      /^(\d+,[^,]+,[^,]+,)(\{.*\})$/gm,
      (_, prefix, json) => `${prefix}"${json.replace(/"/g, '""')}"`
    );

    const csvData: UserData[] = parse(fixedCsv, {
      columns: true,
      skip_empty_lines: true
    })

    csvData.forEach((row, index) => {
      const userLog: UserData = {
        user_id: Number(row?.user_id),
        timestamp: new Date(row?.timestamp),
        action: row?.action,
        metadata: JSON.parse(row?.metadata as string)
      };

      store.UserLogs.push(userLog);
    });

    console.log(store.UserLogs.length)
  } finally {
    isLoading = false;
  }
}