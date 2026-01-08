import { UserData } from "../data/userData";
import { dateFormat } from "../formatters/dateFormat";
import { verificationFormat } from "../formatters/verificationFormat";

interface Props {
  userData: UserData[];
  loading?: boolean;
}
export const UserSubmissionTable = (props: Props) => {
  const { userData, loading } = props;
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr className="table-header">
            <th>Name</th>
            <th style={{ textAlign: "center" }}>Rating</th>
            <th>Country</th>
            <th>Submission Date</th>
            <th>Verification</th>
          </tr>
        </thead>
        <tbody>
          {loading && (
            <tr>
              <td colSpan={5}>Loading...</td>
            </tr>
          )}
          {!loading &&
            userData.map((user, index) => {
              return (
                <tr key={index}>
                  <td>{`${user.firstName} ${user.lastName}`}</td>
                  <td style={{ textAlign: "center" }}>{user.rating}</td>
                  <td>{user.country}</td>
                  <td>{dateFormat(user.submissionDate)}</td>
                  <td>{verificationFormat(user.verified)}</td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
};
