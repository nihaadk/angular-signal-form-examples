/**
 * A single line item in an invoice – used by Example 5 (Array Forms).
 */
export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

/**
 * Invoice model with an array of line items – used by Example 5 (Array Forms).
 */
export interface Invoice {
  customerName: string;
  items: InvoiceItem[];
}

export const emptyItem = (): InvoiceItem => ({
  description: '',
  quantity: 1,
  unitPrice: 0,
});

export const emptyInvoice: Invoice = {
  customerName: '',
  items: [emptyItem()],
};
