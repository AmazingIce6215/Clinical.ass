import { NextResponse } from "next/server";
import { aiJsonCompletion, AI_MODELS } from "@/lib/ai";
import { buildClinicalAiContext, CLINICAL_DIAGNOSIS_SYSTEM } from "@/lib/clinical-ai";
import { getFallbackDiagnosis, getFallbackReasonFromError } from "@/lib/clinical-fallback";
import type { DiagnosisResult, PatientCase } from "@/lib/types";
import { guardRequest } from "@/lib/api-guard";
import { scrubDeep } from "@/lib/rounds/deidentify";

export const maxDuration = 60;

export async function POST(request: Request) {
  const blocked = guardRequest(request, "ai-heavy", "clinical/diagnose");
  if (blocked) return blocked;
  try {
    const body = scrubDeep(await request.json()) as { patientCase: PatientCase };
    const { patientCase } = body;

    const context = buildClinicalAiContext(patientCase);
    const userPrompt = `Patient case summary:\n${context}\n\nUse only the information above. Do not invent any additional symptoms, exam findings, cardiac findings, or test results. Provide diagnosis, differentials, red flags, investigations, management plan, and teaching points based strictly on the provided data.`;

    const result = await aiJsonCompletion<DiagnosisResult>(
      AI_MODELS.smart,
      CLINICAL_DIAGNOSIS_SYSTEM,
      userPrompt,
      { maxRetries: 6, baseRetryDelayMs: 2 },
    );

    const diagnosis =
      result.data ??
      getFallbackDiagnosis(patientCase, getFallbackReasonFromError(result.error?.message));

    return NextResponse.json({
      diagnosis,
      aiPowered: !!result.data,
      aiError: result.data ? undefined : result.error?.message,
    });
  } catch (error) {
    console.error("Diagnosis error:", error);
    return NextResponse.json({ error: "Failed to generate diagnosis" }, { status: 500 });
  }
}
