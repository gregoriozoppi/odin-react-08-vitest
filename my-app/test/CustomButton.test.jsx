// CustomButton.test.jsx
import React from "react";
import { vi, describe, it, expect, afterEach } from 'vitest'
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CustomButton from "../src/CustomButton";

afterEach(() => {
    cleanup();
});

describe("CustomButton", () => {
    it("should render a button with the text 'Click me'", () => {
        render(<CustomButton onClick={() => { }} />);
        const button = screen.getByRole("button", { name: /click me/i });
        expect(button).toBeInTheDocument();
    });

    it("should call the onClick function when clicked", async () => {
        const onClick = vi.fn();
        const user = userEvent.setup()
        render(<CustomButton onClick={onClick} />);
        const button = screen.getByRole("button", { name: /click me/i });
        await user.click(button);
        expect(onClick).toHaveBeenCalled();
    });

    it("should not call the onClick function when it isn't clicked", () => {
        const onClick = vi.fn();
        render(<CustomButton onClick={onClick} />);
        expect(onClick).not.toHaveBeenCalled();
    });
});
