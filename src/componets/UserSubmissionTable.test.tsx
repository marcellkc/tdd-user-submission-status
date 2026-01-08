import { render, screen, within } from "@testing-library/react";
import { UserSubmissionTable } from "./UserSubmissionTable";
import { userData } from "../data/userData";

describe("Table", () => {
  it("should render a table", () => {
    render(<UserSubmissionTable userData={userData} />);
    expect(screen.getByRole("table")).toBeInTheDocument();
  });

  it("should render a table with loading message", () => {
    render(<UserSubmissionTable userData={userData} loading={true} />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it("should render a table with header Rating", () => {
    render(<UserSubmissionTable userData={userData} />);
    expect(screen.getByText("Rating")).toBeInTheDocument();
  });

  it("should render all rows inside table", () => {
    render(<UserSubmissionTable userData={userData} />);
    const table = screen.getByRole("table");
    const body = within(table).getAllByRole("rowgroup")[1];
    const rows = within(body).getAllByRole("row");

    expect(rows).toHaveLength(userData.length);
  });
});
