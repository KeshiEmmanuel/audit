export class PaymentError extends Error {
  constructor(
    message: string,
    public code: string,
    public originalError?: any
  ) {
    super(message);
    this.name = "PaymentError";
    console.error(`[PaymentError] ${code}: ${message}`, originalError);
  }
}