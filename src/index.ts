/**
 * Add two numbers together
 */
export async function add(a: number, b: number): Promise<number> {
  return a + b;
}

/**
 * Multiply two numbers
 */
export async function multiply(a: number, b: number): Promise<number> {
  return a * b;
}

/**
 * Get a greeting message
 */
export async function greet(name: string): Promise<string> {
  return `Hello, ${name}!`;
}

/**
 * Calculate factorial
 */
export async function factorial(n: number): Promise<number> {
  if (n <= 1) return 1;
  return n * await factorial(n - 1);
}
