import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
}

export function Logo({ className, size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl",
  }

  return (
    <div className={cn("flex items-center", className)}>
      <span className={cn("font-bold tracking-tight golden-text-glow", sizeClasses[size])}>
        <span className="bg-gradient-to-r from-yellow-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">
          Spect3
        </span>
        <span className="text-muted-foreground ml-1 text-sm font-normal">.com</span>
      </span>
    </div>
  )
}
