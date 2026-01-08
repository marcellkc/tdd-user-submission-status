import { dateFormat } from "./dateFormat";

describe("dataFormat", () => {
  it("should return data in DD/MM/YYYY", () => {
    const data = "1676549713000"; // Feb 16 2023

    expect(dateFormat(data)).toBe("16/02/2023");
  });
});
