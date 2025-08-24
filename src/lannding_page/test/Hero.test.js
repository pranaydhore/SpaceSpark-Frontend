import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import axios from "axios";
import WatchList from "./WatchList";
import GeneralContext from "./GeneralContext";

// mock axios
jest.mock("axios");

const mockOpenBuyWindow = jest.fn();

const renderWithContext = (ui) => {
  return render(
    <GeneralContext.Provider value={{ openBuyWindow: mockOpenBuyWindow }}>
      {ui}
    </GeneralContext.Provider>
  );
};

describe("WatchList Component", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("shows loading initially", () => {
    renderWithContext(<WatchList />);
    expect(screen.getByText(/loading watchlist/i)).toBeInTheDocument();
  });

  test("renders watchlist data from API", async () => {
    axios.get.mockResolvedValueOnce({
      data: [
        { name: "INFY", price: 1520, percent: "+1.25%", isDown: false },
        { name: "TCS", price: 3420, percent: "-0.85%", isDown: true },
      ],
    });

    renderWithContext(<WatchList />);

    expect(await screen.findByText("INFY")).toBeInTheDocument();
    expect(screen.getByText("TCS")).toBeInTheDocument();
  });

  test("shows error if API fails", async () => {
    axios.get.mockRejectedValueOnce(new Error("API error"));

    renderWithContext(<WatchList />);

    expect(await screen.findByText(/failed to load watchlist/i)).toBeInTheDocument();
  });

  test("calls openBuyWindow when Buy is clicked", async () => {
    axios.get.mockResolvedValueOnce({
      data: [{ name: "INFY", price: 1520, percent: "+1.25%", isDown: false }],
    });

    renderWithContext(<WatchList />);

    // wait until stock appears
    await screen.findByText("INFY");

    // hover to show actions
    fireEvent.mouseEnter(screen.getByText("INFY"));

    // click Buy
    fireEvent.click(screen.getByText("Buy"));

    expect(mockOpenBuyWindow).toHaveBeenCalledWith("INFY");
  });

  test("sells stock and removes it from UI", async () => {
    axios.get.mockResolvedValueOnce({
      data: [{ name: "TCS", price: 3420, percent: "-0.85%", isDown: true }],
    });

    axios.delete.mockResolvedValueOnce({});
    axios.post.mockResolvedValueOnce({});

    renderWithContext(<WatchList />);

    await screen.findByText("TCS");

    // hover to show actions
    fireEvent.mouseEnter(screen.getByText("TCS"));

    // click Sell
    fireEvent.click(screen.getByText("Sell"));

    await waitFor(() => {
      expect(screen.queryByText("TCS")).not.toBeInTheDocument();
    });
  });
});
