import { useAuth } from "../auth/AuthContext";
import useQuery from "../api/useQuery";
import useMutation from "../api/useMutation";
import { useParams, useNavigate } from "react-router";

export default function ActivitiesDetails() {
    const { id } = useParams();
    const { token } = useAuth();
    
    const { data, loading, error, } = useQuery(`/activities/${id}`, "activity");
    const { mutate: deleteActivity, loading: deleteLoading, error: deleteError,
    } = useMutation("DELETE", "/activities/" + id, ["activities", "data"]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    console.log("Token:", token);
    return (
        <div>
            <h1>Activities Details</h1>
            <h2>{data?.name}</h2>
            <p>{data?.description}</p>
            <p>Created by: {data?.creatorName}</p>
            
                {token && (
                        <button onClick={() => deleteActivity()} >
                        {deleteLoading ? "Deleting" : deleteError ? deleteError : "Delete"}
                        </button> 
                )}
        </div>
    )
}