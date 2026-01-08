import { verificationFormat } from "./verificationFormat";

describe("verificationFormat", () => {
  it("should return  verified if true", () => {
    const verification = verificationFormat(true);
    expect(verification).toBe("Verified");
  });
});
it("should return Unverified if false", () => {
  const verification = verificationFormat(false);
  expect(verification).toBe("Unverified");
});
