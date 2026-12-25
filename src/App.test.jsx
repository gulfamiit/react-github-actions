import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, describe, test } from "vitest";
import "@testing-library/jest-dom/vitest";
import App from "./App"

afterEach(() => {
    cleanup();
})

describe("App Component", () => {
    
    test("h1 test", () => {
        render(<App />);

        const heading = screen.getByRole("heading", {
            level: 1,
            name: /Workflow PR Testing/i
        });

        expect(heading).toBeInTheDocument();

    })
})