import { cn } from "@/lib/utils";

/**
 * Elemento de assinatura da marca: um padrão geométrico em losango,
 * inspirado nos motivos de tecelagem tradicionais angolanos, usado
 * com moderação como textura de fundo — nunca como decoração central.
 */
export function WeavePattern({
  className,
  id = "ngola-weave",
}: {
  className?: string;
  id?: string;
}) {
  return (
    <svg
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={id}
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
          patternTransform="scale(1)"
        >
          <path
            d="M28 0 L56 28 L28 56 L0 28 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M28 14 L42 28 L28 42 L14 28 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
