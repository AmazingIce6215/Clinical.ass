import { NextResponse } from "next/server";
import { getNextClinicalStep } from "@/lib/clinical-flow";
import type { PatientCase } from "@/lib/types";
import { guardRequest } from "@/lib/api-guard";

export async function POST(request: Request) {
  const blocked = guardRequest(request, "light", "clinical/next");
  if (blocked) return blocked;
  try {
    const body = (await request.json()) as {
      patientCase: PatientCase;
      completedKeys?: string[];
    };

    const { completedKeys = [] } = body;
    const step = getNextClinicalStep(completedKeys);

    return NextResponse.json({ step, aiPowered: false });
  } catch (error) {
    console.error("Clinical step error:", error);
    return NextResponse.json({ error: "Failed to get next step" }, { status: 500 });
  }
}
