import {  useState } from "react";
import { API_URL } from "../../utils/constants";
import { useData } from "../../hooks/useData";

function ActionTrensForm() {
    const [timeInput, setTimeInput] = useState(['','']);
    const topTrends = useData(API_URL + 'api/action_trends/' + timeInput[0] + '/' + timeInput[1])

    return (
        <div className="table-responsive">
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th scope="col"></th>
                        <th scope="col">user_id</th>
                        <th scope="col">action</th>
                        <th scope="col">count</th>
                    </tr>
                </thead>
                <tbody>
                    {topTrends?.map((userAction, index) => {
                        return (
                            <tr key={index}>
                                <th scope="row">{index}</th>
                                <td>{String(userAction.user_id)}</td>
                                <td>{String(userAction.action)}</td>
                                <td>{String(userAction?.count)}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default ActionTrensForm;