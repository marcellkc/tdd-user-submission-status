import {
  render,
  screen,
  waitForElementToBeRemoved,
  within,
} from "@testing-library/react";
import { UserSubmission } from ".";
import { userData } from "../../data/userData";

describe("Table", () => {
  it("should render a table", () => {
    render(<UserSubmission />);
    expect(screen.getByText(/user submission status/i)).toBeInTheDocument();
  });

  it("should render user table", () => {
    render(<UserSubmission />);
    expect(screen.getByText("Rating")).toBeInTheDocument();
  });

  it("should render user table with users after loading", async () => {
    render(<UserSubmission />);

    await waitForElementToBeRemoved(screen.queryByText(/loading/i));

    const table = screen.getByRole("table");
    const body = within(table).getAllByRole("rowgroup")[1];
    const rows = within(body).getAllByRole("row");

    expect(rows).toHaveLength(userData.length);
  });
});
