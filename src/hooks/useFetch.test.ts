import { renderHook, waitFor } from "@testing-library/react";
import { useFetch } from "./useFetch";

describe("useFetchedData", () => {
  let fetchMock: any;
  beforeEach(() => {
    fetchMock = jest.spyOn(global, "fetch");
  });

  afterEach(() => {
    fetchMock.mockRestore();
  });

  it("should return the initial values for data, error and loading and then mocked value", async () => {
    const mockData = [{ id: 1, name: "Item 1" }];
    const mockResponse = {
      ok: true,
      json: () => Promise.resolve(mockData),
    };
    fetchMock.mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useFetch("https://"));

    expect(result.current).toEqual({ data: null, loading: true, error: null });

    await waitFor(() =>
      expect(result.current).toEqual({
        data: mockData,
        error: null,
        loading: false,
      })
    );
  });

  it("should return the error", async () => {
    const error = { name: "Some Error" };
    const mockResponse = {
      ok: true,
      error,
      json: () => Promise.reject(error),
    };
    fetchMock.mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useFetch("https://"));

    expect(result.current).toEqual({ data: null, loading: true, error: null });

    await waitFor(() =>
      expect(result.current).toEqual({
        data: null,
        error: error,
        loading: false,
      })
    );
  });

  it("should return not return error if aborted", async () => {
    const error = { name: "AbortError" };
    const mockResponse = {
      ok: true,
      error,
      json: () => Promise.reject(error),
    };
    fetchMock.mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useFetch("https://"));

    expect(result.current).toEqual({ data: null, loading: true, error: null });

    await waitFor(() =>
      expect(result.current).toEqual({
        data: null,
        error: null,
        loading: false,
      })
    );
  });

  it("should return the error if response not ok", async () => {
    const mockResponse = {
      status: "test error",
      ok: false,
      json: () => Promise.resolve(mockResponse),
    };
    fetchMock.mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useFetch("https://"));

    await waitFor(() => expect(result.current.error).toBeInstanceOf(Error));
  });
});
