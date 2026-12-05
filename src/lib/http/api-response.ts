import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { VersionConflictError } from "@/types";
import { BadRequestError, ForbiddenError, NotFoundError, UnauthorizedError } from "./api-errors";

export function handleApiError(err: unknown): NextResponse {
  if (err instanceof UnauthorizedError) {
    return NextResponse.json({ code: err.code, message: err.message }, { status: 401 });
  }
  if (err instanceof ForbiddenError) {
    return NextResponse.json({ code: err.code, message: err.message }, { status: 403 });
  }
  if (err instanceof NotFoundError) {
    return NextResponse.json({ code: err.code, message: err.message }, { status: 404 });
  }
  if (err instanceof BadRequestError) {
    return NextResponse.json({ code: err.code, message: err.message }, { status: 400 });
  }
  if (err instanceof SyntaxError) {
    return NextResponse.json({ code: "BAD_REQUEST", message: "Malformed JSON body" }, { status: 400 });
  }
  if (err instanceof ZodError) {
    return NextResponse.json(
      { code: "VALIDATION_ERROR", message: "Invalid input", issues: err.flatten() },
      { status: 400 },
    );
  }
  if (err instanceof VersionConflictError) {
    return NextResponse.json(
      { code: err.code, message: err.message, serverPage: err.serverPage },
      { status: 409 },
    );
  }
  return NextResponse.json(
    { code: "INTERNAL_ERROR", message: "Unexpected server error" },
    { status: 500 },
  );
}
