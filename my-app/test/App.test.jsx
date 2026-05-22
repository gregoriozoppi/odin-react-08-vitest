// App.test.jsx

import React from "react";
import App from "../src/App";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";

afterEach(() => {
    cleanup();
});

describe("App component", () => {
    it("renders correct heading", () => {
        render(<App />);
        // using regex with the i flag allows simpler case-insensitive comparison
        expect(screen.getByRole("heading").textContent).toMatch(/Magnificent Monkeys/i);
    });

    it("renders magnificent monkeys", () => {
        // since screen does not have the container property, we'll destructure render to obtain a container for this test
        const { container } = render(<App />);
        expect(container).toMatchSnapshot();
    });

    it("updates heading on button click", async () => {
        render(<App />);
        const button = screen.getByRole("button", { name: /click me/i });
        await userEvent.click(button);
        expect(screen.getByRole("heading").textContent).toMatch(/Radical Rhinos/i);
    });
});
