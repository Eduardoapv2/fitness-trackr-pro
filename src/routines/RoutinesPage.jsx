import { useAuth } from "../auth/AuthContext";
import RoutineList from "./RoutineList";
export default function ActivitiesPage() {
    const { token } = useAuth();
    return (
        <>
            <h1>Routines</h1>
            <RoutineList />
            {token && <RoutineForm />}
        </>
    );
}