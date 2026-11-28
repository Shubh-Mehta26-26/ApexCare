'use client';

import React, { useState } from 'react';
import { Bill, Patient, BillItem, PaymentMethod } from '@/lib/types';
import { 
  CreditCard, 
  Search, 
  Plus, 
  Printer, 
  X, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  DollarSign, 
  FileCheck2,
  Building2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface BillingViewProps {
  bills: Bill[];
  patients: Patient[];
  onCreateBill: (data: any) => Promise<void>;
  onRecordPayment: (billId: string, paymentMethod: PaymentMethod) => Promise<void>;
}

export default function BillingView({
  bills,
  patients,
  onCreateBill,
  onRecordPayment
}: BillingViewProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingBill, setViewingBill] = useState<Bill | null>(null);
  const [payingBill, setPayingBill] = useState<Bill | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Credit-Card');

  // Form state
  const [patientId, setPatientId] = useState(patients[0]?.id || '');
  const [discountPerc, setDiscountPerc] = useState(0);
  const [taxPerc, setTaxPerc] = useState(5);
  const [isPaidImmediately, setIsPaidImmediately] = useState(false);
  const [initialPaymentMethod, setInitialPaymentMethod] = useState<PaymentMethod>('Credit-Card');

  const [items, setItems] = useState<Array<{
    description: string;
    category: 'Consultation' | 'Medication' | 'Lab Test' | 'Procedure' | 'Room Charge';
    quantity: number;
    unitPrice: number;
  }>>([
    { description: 'Specialist Consultation Fee', category: 'Consultation', quantity: 1, unitPrice: 120 }
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleAddItem = () => {
    setItems([
      ...items,
      { description: 'Lab Diagnostic / Medication', category: 'Lab Test', quantity: 1, unitPrice: 50 }
    ]);
  };

  const handleRemoveItem = (index: number) => {
    if (items.length === 1) return;
    setItems(items.filter((_, i) => i !== index));
  };

  const handleItemChange = (index: number, field: string, val: any) => {
    const updated = [...items];
    (updated[index] as any)[field] = val;
    setItems(updated);
  };

  // Calculations
  const subtotal = items.reduce((acc, curr) => acc + (Number(curr.quantity) * Number(curr.unitPrice)), 0);
  const afterDiscount = subtotal - (subtotal * (discountPerc / 100));
  const estimatedTotal = Number((afterDiscount + (afterDiscount * (taxPerc / 100))).toFixed(2));

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const validItems = items.filter(it => it.description.trim() !== '' && it.unitPrice > 0);
    if (validItems.length === 0) {
      setErrorMsg('Please specify at least one billable item.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onCreateBill({
        patientId,
        items: validItems,
        discountPercentage: discountPerc,
        taxPercentage: taxPerc,
        isPaid: isPaidImmediately,
        paymentMethod: isPaidImmediately ? initialPaymentMethod : undefined
      });

      if (isPaidImmediately) {
        try { confetti({ particleCount: 70, spread: 60 }); } catch {}
      }

      setDiscountPerc(0);
      setItems([{ description: 'Specialist Consultation Fee', category: 'Consultation', quantity: 1, unitPrice: 120 }]);
      setIsModalOpen(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error creating invoice';
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmPayment = async () => {
    if (!payingBill) return;
    try {
      await onRecordPayment(payingBill.id, paymentMethod);
      try { confetti({ particleCount: 80, spread: 70 }); } catch {}
      setPayingBill(null);
    } catch (err) {
      alert('Error recording payment.');
    }
  };

  const filteredBills = bills.filter(b => {
    const matchesSearch = 
      b.id.toLowerCase().includes(search.toLowerCase()) ||
      b.patientName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-emerald-600" />
            <span>Billing, Invoices & Settlement</span>
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Itemize consultations, pharmacy dispenses, pathology charges, and process insurance claims.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Generate New Invoice</span>
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by invoice number (e.g. INV-9001), patient name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 bg-white text-gray-900"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white text-gray-700 w-full sm:w-auto"
        >
          <option value="all">All Payment Statuses</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
        </select>
      </div>

      {/* Invoices Table */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200 text-gray-600 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">Invoice ID & Date</th>
                <th className="py-3.5 px-4">Patient</th>
                <th className="py-3.5 px-4">Line Items</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Payment Method</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredBills.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-400">
                    No billing records found.
                  </td>
                </tr>
              ) : (
                filteredBills.map((bill) => (
                  <tr key={bill.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="font-mono font-bold text-emerald-700 block">{bill.id}</span>
                      <span className="text-[11px] text-gray-400">{new Date(bill.issuedAt).toLocaleDateString()}</span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-bold text-gray-900 block">{bill.patientName}</span>
                      <span className="text-[10px] text-gray-400 font-mono">{bill.patientId}</span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-gray-800">{bill.items.length} items</span>
                      <span className="text-[11px] text-gray-500 block truncate max-w-[200px]">
                        {bill.items.map(it => it.description).join(', ')}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-black text-gray-900 text-sm block">${bill.totalAmount}</span>
                      {bill.discountPercentage > 0 && (
                        <span className="text-[10px] text-emerald-600 font-semibold">{bill.discountPercentage}% Disc Applied</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-gray-700 font-medium">
                      {bill.paymentMethod || <span className="text-gray-400 italic">Unspecified</span>}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase inline-block ${
                        bill.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {bill.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {bill.status === 'Pending' && (
                          <button
                            onClick={() => setPayingBill(bill)}
                            className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-emerald-600 text-white hover:bg-emerald-500"
                          >
                            Collect
                          </button>
                        )}
                        <button
                          onClick={() => setViewingBill(bill)}
                          className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center gap-1"
                        >
                          <Printer className="w-3 h-3" />
                          <span>Receipt</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Collect Payment Modal */}
      {payingBill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-gray-100 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <DollarSign className="w-6 h-6" />
            </div>

            <div className="text-center">
              <span className="text-[10px] font-mono font-bold text-gray-400 uppercase">{payingBill.id}</span>
              <h3 className="text-lg font-bold text-gray-900 mt-1">Record Bill Settlement</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Collecting <strong className="text-gray-900 text-base">${payingBill.totalAmount}</strong> from {payingBill.patientName}.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Select Payment Channel</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white font-bold text-gray-900"
              >
                <option value="Credit-Card">Credit Card (POS Terminal)</option>
                <option value="Debit-Card">Debit Card</option>
                <option value="Insurance">Health Insurance Pre-Auth</option>
                <option value="Online-UPI">Online / UPI Transfer</option>
                <option value="Cash">Cash at Hospital Cashier</option>
              </select>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPayingBill(null)}
                className="flex-1 py-2.5 text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmPayment}
                className="flex-1 py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-md shadow-emerald-600/30"
              >
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Printable Invoice Modal Receipt */}
      {viewingBill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden max-h-[92vh] flex flex-col">
            <div className="p-4 bg-gray-900 text-white flex items-center justify-between shrink-0">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Hospital Invoice & Tax Receipt
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 text-xs font-bold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print Receipt
                </button>
                <button
                  onClick={() => setViewingBill(null)}
                  className="p-1.5 text-white/80 hover:text-white rounded-lg hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Printable Body */}
            <div className="p-8 overflow-y-auto space-y-6 text-gray-900 bg-white" id="invoice-sheet">
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b-2 border-gray-800">
                <div>
                  <h3 className="text-xl font-black text-blue-900">ApexCare Regional Hospital</h3>
                  <p className="text-[11px] text-gray-500">Tax ID / PAN: MED-HOSP-990142</p>
                  <p className="text-[10px] text-gray-400">Accounts & Billing Desk • Ext: 4400</p>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-md text-xs font-black uppercase border ${
                    viewingBill.status === 'Paid' 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-300' 
                      : 'bg-amber-50 text-amber-700 border-amber-300'
                  }`}>
                    {viewingBill.status === 'Paid' ? 'PAID & SETTLED' : 'PAYMENT DUE'}
                  </span>
                  <div className="mt-2 text-xs">
                    <span className="text-gray-400 block">Invoice No:</span>
                    <strong className="font-mono text-gray-900">{viewingBill.id}</strong>
                  </div>
                </div>
              </div>

              {/* Patient and Date */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200 text-xs">
                <div>
                  <span className="text-gray-400 block font-semibold mb-0.5">Billed To:</span>
                  <strong className="text-gray-900 text-sm block">{viewingBill.patientName}</strong>
                  <span className="text-gray-500 font-mono">Patient ID: {viewingBill.patientId}</span>
                </div>
                <div className="text-right">
                  <span className="text-gray-400 block font-semibold mb-0.5">Billing Date:</span>
                  <strong className="text-gray-900 block">{new Date(viewingBill.issuedAt).toLocaleDateString()}</strong>
                  {viewingBill.paymentMethod && (
                    <span className="text-emerald-700 font-bold block mt-1">Paid via {viewingBill.paymentMethod}</span>
                  )}
                </div>
              </div>

              {/* Line Items Table */}
              <div>
                <table className="w-full text-left text-xs border border-gray-200 rounded-xl overflow-hidden">
                  <thead className="bg-gray-100 text-gray-700 uppercase font-bold text-[10px]">
                    <tr>
                      <th className="py-2.5 px-3">Item Description</th>
                      <th className="py-2.5 px-3">Category</th>
                      <th className="py-2.5 px-3 text-center">Qty</th>
                      <th className="py-2.5 px-3 text-right">Unit Price</th>
                      <th className="py-2.5 px-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {viewingBill.items.map((it, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="py-2.5 px-3 font-semibold text-gray-900">{it.description}</td>
                        <td className="py-2.5 px-3 text-gray-500">{it.category}</td>
                        <td className="py-2.5 px-3 text-center">{it.quantity}</td>
                        <td className="py-2.5 px-3 text-right">${it.unitPrice}</td>
                        <td className="py-2.5 px-3 text-right font-bold text-gray-900">${it.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Calculation Summary */}
              <div className="flex justify-end pt-2">
                <div className="w-64 space-y-1.5 text-xs">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal:</span>
                    <span className="font-bold text-gray-900">${viewingBill.subtotal}</span>
                  </div>
                  {viewingBill.discountPercentage > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span>Discount ({viewingBill.discountPercentage}%):</span>
                      <span>-${(viewingBill.subtotal * (viewingBill.discountPercentage / 100)).toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>Applicable Tax ({viewingBill.taxPercentage}%):</span>
                    <span>+${(viewingBill.subtotal * (viewingBill.taxPercentage / 100)).toFixed(2)}</span>
                  </div>
                  <div className="pt-2 border-t-2 border-gray-800 flex justify-between text-sm font-black text-gray-900">
                    <span>Grand Total:</span>
                    <span className="text-emerald-700">${viewingBill.totalAmount}</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold text-gray-700">
                    <span>Amount Paid:</span>
                    <span>${viewingBill.paidAmount}</span>
                  </div>
                  {viewingBill.totalAmount - viewingBill.paidAmount > 0 && (
                    <div className="flex justify-between text-xs font-bold text-rose-600">
                      <span>Balance Outstanding:</span>
                      <span>${(viewingBill.totalAmount - viewingBill.paidAmount).toFixed(2)}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer Stamp */}
              <div className="pt-8 border-t border-gray-200 flex justify-between items-end text-[10px] text-gray-400">
                <p>Official computer generated billing document. Retain for insurance tax claims.</p>
                <div className="text-right">
                  <span className="font-bold text-gray-800 block">ApexCare Cashier Office</span>
                  <span>Authorized Signature</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Generate Invoice Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-h-[92vh] flex flex-col">
            <div className="bg-gradient-to-r from-emerald-950 to-emerald-800 p-6 text-white flex items-center justify-between shrink-0">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">Hospital Invoicing</span>
                <h2 className="text-xl font-black mt-1 text-white">Create Patient Invoice</h2>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-6 overflow-y-auto space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                  {errorMsg}
                </div>
              )}

              {/* Patient Selection */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Select Patient</label>
                <select
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white font-semibold"
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.id})</option>
                  ))}
                </select>
              </div>

              {/* Line Items */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-gray-800">Billable Charges</label>
                  <button
                    type="button"
                    onClick={handleAddItem}
                    className="text-xs text-emerald-700 font-bold hover:underline"
                  >
                    + Add Charge Item
                  </button>
                </div>

                {items.map((it, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-2xl border border-gray-200 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                    <div className="sm:col-span-5">
                      <input
                        type="text"
                        placeholder="Description (e.g. ECG Test)"
                        value={it.description}
                        onChange={(e) => handleItemChange(idx, 'description', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-gray-300 bg-white"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <select
                        value={it.category}
                        onChange={(e) => handleItemChange(idx, 'category', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-gray-300 bg-white"
                      >
                        <option value="Consultation">Consultation</option>
                        <option value="Medication">Medication</option>
                        <option value="Lab Test">Lab Test</option>
                        <option value="Procedure">Procedure</option>
                        <option value="Room Charge">Room Charge</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <input
                        type="number"
                        min={1}
                        placeholder="Qty"
                        value={it.quantity}
                        onChange={(e) => handleItemChange(idx, 'quantity', Number(e.target.value))}
                        className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-gray-300 bg-white text-center"
                      />
                    </div>
                    <div className="sm:col-span-2 flex items-center gap-1">
                      <input
                        type="number"
                        min={0}
                        placeholder="$ Price"
                        value={it.unitPrice}
                        onChange={(e) => handleItemChange(idx, 'unitPrice', Number(e.target.value))}
                        className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-gray-300 bg-white text-right font-bold"
                      />
                      {items.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(idx)}
                          className="p-1 text-rose-500 hover:text-rose-700"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Discount & Tax */}
              <div className="grid grid-cols-2 gap-3 p-3 bg-emerald-50/50 rounded-xl border border-emerald-100">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Discount %</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={discountPerc}
                    onChange={(e) => setDiscountPerc(Number(e.target.value))}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-gray-300 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Tax / GST %</label>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={taxPerc}
                    onChange={(e) => setTaxPerc(Number(e.target.value))}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-gray-300 bg-white"
                  />
                </div>
              </div>

              {/* Total Summary */}
              <div className="p-3 bg-gray-100 rounded-xl flex items-center justify-between text-xs">
                <span className="font-bold text-gray-700">Estimated Total Due:</span>
                <span className="text-base font-black text-emerald-700">${estimatedTotal}</span>
              </div>

              {/* Instant Payment Option */}
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-gray-900">
                  <input
                    type="checkbox"
                    checked={isPaidImmediately}
                    onChange={(e) => setIsPaidImmediately(e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>Record Immediate Payment Settlement</span>
                </label>

                {isPaidImmediately && (
                  <div className="pt-2">
                    <label className="block text-[11px] font-semibold text-gray-600 mb-1">Payment Method</label>
                    <select
                      value={initialPaymentMethod}
                      onChange={(e) => setInitialPaymentMethod(e.target.value as PaymentMethod)}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-gray-300 bg-white font-bold"
                    >
                      <option value="Credit-Card">Credit Card</option>
                      <option value="Cash">Cash</option>
                      <option value="Insurance">Health Insurance</option>
                      <option value="Online-UPI">Online / UPI</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-md shadow-emerald-600/30"
                >
                  {isSubmitting ? 'Creating...' : 'Create Invoice'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
