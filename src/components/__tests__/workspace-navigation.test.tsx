import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppShell } from "@/components/app-shell";
import { LandingActions } from "@/components/landing/landing-actions";
import DashboardPage from "@/app/dashboard/page";
import HomePage from "@/app/page";

const mockPush = jest.fn();
const mockReplace = jest.fn();
const mockLogout = jest.fn();
const mockGoAnonymous = jest.fn();
let mockPathname = "/dashboard";
let mockSession: { userId: string; firstName: string; email?: string; createdAt: number } | null = {
  userId: "guest-test",
  firstName: "",
  createdAt: 1,
};

jest.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
  useRouter: () => ({ push: mockPush, replace: mockReplace }),
}));

jest.mock("@/context/auth-context", () => ({
  useAuth: () => ({
    session: mockSession,
    ready: true,
    logout: mockLogout,
    goAnonymous: mockGoAnonymous,
  }),
}));

describe("workspace entry and navigation", () => {
  beforeEach(() => {
    localStorage.clear();
    mockPathname = "/dashboard";
    mockSession = { userId: "guest-test", firstName: "", createdAt: 1 };
    jest.clearAllMocks();
  });

  test("a first visit goes straight to five questions as a guest", async () => {
    const user = userEvent.setup();
    mockSession = null;

    render(<LandingActions />);
    await user.click(screen.getByRole("button", { name: "Start the 5 questions" }));

    expect(mockGoAnonymous).toHaveBeenCalledTimes(1);
    expect(mockPush).toHaveBeenCalledWith("/practice/session?count=5&first=1");
    expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/sign-in");
  });

  test("marks the current module and provides workspace breadcrumbs", () => {
    mockPathname = "/teaching";

    render(
      <AppShell title="AI practice (not checked)">
        <h1>Teaching workspace</h1>
      </AppShell>,
    );

    expect(screen.getAllByRole("link", { name: /AI practice/ }).some((link) => link.getAttribute("aria-current") === "page")).toBe(true);
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toHaveTextContent(/Today.*AI practice/);
    expect(screen.getByRole("link", { name: "Skip to main content" })).toHaveAttribute("href", "#main-content");
  });

  test("a first visit sees the full overview with a clear first step", () => {
    const { container } = render(<DashboardPage />);

    expect(screen.getByRole("link", { name: "Start 5 questions" })).toHaveAttribute("href", "/practice/session?count=5&first=1");
    expect(screen.getByRole("heading", { name: "Your last two weeks" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Your syllabus" })).toBeInTheDocument();
    expect(screen.getByText("Your answers will show up here, one bar a day.")).toBeInTheDocument();
    expect(container.querySelector("canvas")).toBeNull();
  });

  test("landing page offers a real question to answer straight away", async () => {
    const user = userEvent.setup();
    render(<HomePage />);

    expect(screen.getByRole("heading", { level: 1, name: "Five ERPM questions. No sign-up." })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Fluid overload in the recovery phase/ }));
    expect(screen.getByText("Correct.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Now try 5 more" })).toBeInTheDocument();
    expect(screen.queryByText(/independent modules/i)).not.toBeInTheDocument();
  });
});
