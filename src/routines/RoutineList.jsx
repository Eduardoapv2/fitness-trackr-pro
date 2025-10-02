
import { useAuth } from "../auth/AuthContext";
import useQuery from "../api/useQuery";
import useMutation from "../api/useMutation";

/** Shows a list of routines. */
export default function ActivityRoutine() {
    const {
        data: routines,
        loading,
        error,
    } = useQuery("/routines", "routines");

    if (loading || !routines) return <p>Loading...</p>;
    if (error) return <p>Sorry! {error}</p>;

    return (
        <ul>
            {routines.map((routine) => (
                <ActivityRoutineItem key={routine.id} routine={routine} />
            ))}
        </ul>
    );
}

/** Shows a single routine. Logged-in users will also see a delete button. */
function ActivityRoutineItem({ routine }) {
    const { token } = useAuth();
    const {
        mutate: deleteRoutine,
        loading,
        error,
    } = useMutation("DELETE", "/routines/" + routine.id, ["routines"]);

    return (
        <li>
            <p>{routine.name}</p>
            {token && (
                <button onClick={() => deleteRoutine()}>
                    {loading ? "Deleting" : error ? error : "Delete"}
                </button>
            )}
        </li>
    );
}