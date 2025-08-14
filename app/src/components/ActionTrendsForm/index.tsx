import { useState, type ChangeEvent, type FormEvent } from "react";
import { API_URL } from "../../utils/constants";
import type { ActionTrendsOutput, UserSummaryInputTypes } from "../../utils/types";

function ActionTrensForm() {
    const [timeInput, setTimeInput] = useState<(Date | null)[]>([null, null]);
    const [showTrends, setShowTrends] = useState(false);
    const [trends, setTrends] = useState<ActionTrendsOutput[]>([]);

    function handleChange(e: ChangeEvent<HTMLInputElement>, inputField: UserSummaryInputTypes) {
        e.preventDefault();
        const value = e.currentTarget.value;
        const newTimeInput = { ...timeInput };
        const index: number = inputField === 'start_time' ? 0 : 1;
        newTimeInput[index] = new Date(value);
        setTimeInput(newTimeInput);
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        (async () => {
            const start_time_param = timeInput[0] ?? '';
            const end_time_param = timeInput[1] ?? '';
            const fetch_url = API_URL + 'api/action_trends/' + start_time_param + '/' + end_time_param;
            const response = await fetch(fetch_url);
            const data = await response.json();
            setShowTrends(true);
            setTrends(data);
        })();
    }

    const renderForm = () => {
        return (
            <div>
                <div className="px-2 py-2 border-bottom">
                    <p className="mb-2 medium">
                        Use the optional values <span className="fw-bold">start_time</span> and  <span className="fw-bold">end_time</span> to filter the top trends for user actions.
                    </p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="form-group mb-3">
                        <label htmlFor="exampleInputStartTime">
                            Start time
                            <span className="text-muted"> (Optional)</span>
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="exampleInputStartTime"
                            placeholder="Enter start time in date format"
                            onChange={(e) => handleChange(e, 'start_time')}
                        />
                    </div>

                    <div className="form-group mb-3">
                        <label htmlFor="exampleInputEndTime">
                            End time
                            <span className="text-muted"> (Optional)</span>
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="exampleInputEndTime"
                            placeholder="Enter end time in date format"
                            onChange={(e) => handleChange(e, 'end_time')}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary">Submit</button>
                </form>
            </div>
        )
    }

    const renderTable = () => {
        return (
            <div>
                <div className="table-responsive">
                    <table className="table table-striped">
                        <thead>
                            <tr>
                                <th scope="col"></th>
                                <th scope="col">user_id</th>
                                <th scope="col">action</th>
                                <th scope="col">count</th>
                            </tr >
                        </thead >
                        <tbody>
                            {trends?.map((userAction, index) => {
                                return (
                                    <tr key={index}>
                                        <th scope="row">{index}</th>
                                        <td>{String(userAction.user_id)}</td>
                                        <td>{String(userAction.action)}</td>
                                        <td>{String(userAction.count)}</td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table >
                </div >
                <div>
                    <a
                        className="btn btn-primary mt-3"
                        role="button"
                        onClick={() => {
                            setShowTrends(false);
                        }}
                    >Filter trends by another time period</a>
                </div>
            </div>

        )
    }

    return (
        <div>
            {!showTrends ? (renderForm()) : (renderTable())}
        </div >
    )
}

export default ActionTrensForm;