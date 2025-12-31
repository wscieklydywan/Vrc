type ClassValue = string | number | boolean | undefined | null | ClassValue[]

function clsx(...inputs: ClassValue[]): string {
  return inputs.flat().filter(Boolean).join(" ")
}

function twMerge(classes: string): string {
  // Simple implementation - just return the classes as-is
  // In a full implementation, this would deduplicate Tailwind classes
  return classes
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
