/**
 * Web app re-exports the shared types so the rest of the app can keep
 * importing from `@/types`. The single source of truth lives in
 * `packages/shared-types/src/index.ts` and is consumed by the Laravel
 * backend's response shapes too.
 */
export * from "@fujishops/shared-types";
