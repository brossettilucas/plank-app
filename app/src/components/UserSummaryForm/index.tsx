import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { API_URL } from "../../utils/constants";
import type { UserSummaryInput, UserSummaryInputTypes, UserSummaryOutput } from "../../utils/types";

function UserSummaryForm() {
    const [userInput, setUserInput] = useState<UserSummaryInput>({ user_id: -1 });
    const [showSummary, setShowSummary] = useState(false);
    const [analytics, setAnalytics] = useState({} as UserSummaryOutput);

    function buildAnalyticsCards() {
        const fieldsInfo = [
            {
                value: analytics.total,
                info: "was the total number of actions of this user."
            },
            {
                value: analytics.mostFrequentAction.frequency.field,
                info: "is the most frequent action of this user, with " + analytics.mostFrequentAction.frequency.total + " ocurrences.",
                html: (<h5 className="card-title fw-normal"> is the most frequent action of this user, with{' '}
                    <strong>{analytics.mostFrequentAction.frequency.total}</strong> occurrences.</h5>)
            },
            {
                value: analytics.mostFrequentPage.frequency.field,
                info: "is the most visited page of this user, with " + analytics.mostFrequentPage.frequency.total + " views.",
                html: (<h5 className="card-title fw-normal"> is the most visited page of this user, with{' '}
                    <strong>{analytics.mostFrequentPage.frequency.total}</strong> views.</h5>)
            },
            {
                value: analytics.avgDuration.toFixed(2),
                info: "is the average duration time of this user activity."
            }
        ];

        return (
            <div>
                <div className="row row-cols-1 row-cols-md-2 g-4">
                    {fieldsInfo.map((info, index) => {
                        return (
                            <div key={index}>
                                <div className="col">
                                    <div className="card text-center">
                                        <div className="d-flex justify-content-center align-items-center pt-3">
                                            <h1 className="mb-0">{info.value}</h1>
                                        </div>
                                        <div className="card-body">
                                            {info.html ?? <h5 className="card-title fw-normal">{info.info}</h5>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        )
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const user_id = userInput?.user_id;
        if (userInput?.user_id !== -1) {
            (async () => {
                const start_time = userInput?.start_time ?? '';
                const end_time = userInput?.end_time ?? '';
                const fetch_url = API_URL + 'api/summary/' + user_id + '/sessions/' + start_time + '/' + end_time;
                const response = await fetch(fetch_url);
                const data = await response.json();
                setShowSummary(true);
                setAnalytics(data);
            })();

        } else {
            // TODO : tratar melhor essa exceção
            console.log('Invalid useId');
            return;
        }
    }

    function handleChange(e: ChangeEvent<HTMLInputElement>, inputField: UserSummaryInputTypes) {
        e.preventDefault();
        const value = e.currentTarget.value;
        const newUserInput = { ...userInput };
        if (inputField === 'user_id') {
            newUserInput[inputField] = Number(value);
        } else if (['start_time', 'end_time'].includes(inputField)) {
            newUserInput[inputField] = new Date(value);
        } else {
            throw 'Not a recognizable input type.';
        }

        setUserInput(newUserInput);
    }

    return ((
        <div>
            {showSummary ? (
                <div>
                    <p>Here is the Summary for user with Id <span className="fw-bold">{userInput.user_id}</span>:</p>
                    <div>{buildAnalyticsCards()}</div>
                    <div>
                        <a
                            className="btn btn-primary mt-3"
                            role="button"
                            onClick={() => {
                                setShowSummary(false);
                                setUserInput({ user_id: -1 });
                            }}
                        >Summary for other user</a>
                    </div>
                </div>
            ) : (
                <div>
                    <div className="px-2 py-2 border-bottom">
                        <p className="mb-2 medium">
                            Type your user_id to retrieve your log stats. <br /> Use the optional values start_time and end_time to filter your logs between the specified span of time.
                        </p>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group mb-3">
                            <label htmlFor="exampleInputUserId">User ID</label>
                            <input
                                type="text"
                                className="form-control"
                                id="exampleInputUserId"
                                aria-describedby="userId"
                                placeholder="Enter User ID"
                                onChange={(e) => handleChange(e, 'user_id')}
                            />
                        </div>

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
            )}
        </div>
    )
    )
}

export default UserSummaryForm;