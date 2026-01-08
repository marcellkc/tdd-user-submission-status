import { userData } from "../../data/userData";
import { UserSubmissionTable } from "../../componets/UserSubmissionTable";
import { useFetch } from "../../hooks/useFetch";

export const UserSubmission = () => {
  const { data, loading } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );
  return (
    <>
      <h1>User Submission Status</h1>
      <UserSubmissionTable userData={data ? userData : []} loading={loading} />
    </>
  );
};
