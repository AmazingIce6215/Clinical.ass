import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { getModuleByPath, getTabByPath, modules, modulesForTab, tabs } from "@/lib/modules";

const root = process.cwd();

describe("Orizon redesign contract", () => {
  test("uses five tabs and a central module registry", () => {
    expect(tabs.map((tab) => tab.label)).toEqual(["Today", "Library", "Practice", "Rounds", "Simulate"]);
    expect(modules.map((entry) => entry.id)).toEqual(
      expect.arrayContaining([
        "clinical", "classic", "teaching", "osce", "image-diagnosis", "calculators",
        "library", "stats", "practice", "mock", "review", "rounds",
      ]),
    );
    for (const entry of modules) expect(tabs.some((tab) => tab.id === entry.tab)).toBe(true);
    expect(modulesForTab("simulate").map((entry) => entry.id)).toEqual(["simulate", "osce", "image-diagnosis", "teaching"]);
    expect(getModuleByPath("/calculators/heart-score")?.id).toBe("calculators");
    expect(getModuleByPath("/library/dengue")?.id).toBe("library");
    expect(getTabByPath("/practice/mock")?.id).toBe("practice");
  });

  test("standardizes display branding while retaining compatibility identifiers", () => {
    const manifest = JSON.parse(
      readFileSync(resolve(root, "public/manifest.json"), "utf8"),
    ) as { name: string; short_name: string };
    const packageJson = JSON.parse(
      readFileSync(resolve(root, "package.json"), "utf8"),
    ) as { name: string };
    const capacitor = readFileSync(resolve(root, "capacitor.config.ts"), "utf8");
    const infoPlist = readFileSync(resolve(root, "ios/App/App/Info.plist"), "utf8");
    const appIcon = readFileSync(resolve(root, "src/app/icon.svg"), "utf8");

    expect(manifest.name).toBe("Orizon");
    expect(manifest.short_name).toBe("Orizon");
    expect(packageJson.name).toBe("orizon");
    expect(capacitor).toContain("appName: 'Orizon'");
    expect(infoPlist).toContain("<string>Orizon</string>");
    expect(appIcon).toContain('aria-label="Orizon"');
    expect(appIcon).not.toContain("Wardly");
    expect(capacitor).toContain("appId: 'com.clincalass.app'");
    expect(capacitor).toContain("https://clinicalass.vercel.app");
  });

  test("removes decorative heart and WebGL implementation without removing the HEART Score", () => {
    const packageJson = JSON.parse(
      readFileSync(resolve(root, "package.json"), "utf8"),
    ) as { dependencies: Record<string, string> };
    const calculatorRegistry = readFileSync(
      resolve(root, "src/lib/calculators/registry.ts"),
      "utf8",
    );

    expect(existsSync(resolve(root, "src/components/brain"))).toBe(false);
    expect(existsSync(resolve(root, "public/models/xbot.glb"))).toBe(false);
    expect(packageJson.dependencies).not.toHaveProperty("three");
    expect(packageJson.dependencies).not.toHaveProperty("@react-three/fiber");
    expect(packageJson.dependencies).not.toHaveProperty("@react-three/drei");
    expect(packageJson.dependencies).not.toHaveProperty("gsap");
    expect(packageJson.dependencies).not.toHaveProperty("simplex-noise");
    expect(calculatorRegistry).toContain("heart");
  });

  test("keeps Supabase profile writes owner-only and display names non-unique", () => {
    const migration = readFileSync(
      resolve(root, "supabase/migrations/00005_fix_auth_profile_security.sql"),
      "utf8",
    );

    expect(migration).toContain("drop constraint if exists profiles_first_name_key");
    expect(migration).toContain("to authenticated");
    expect(migration).toContain("with check ((select auth.uid()) = id)");
    expect(migration).toContain("revoke all on table public.profiles from anon");
    expect(migration).not.toContain("using (true)");
  });
});
