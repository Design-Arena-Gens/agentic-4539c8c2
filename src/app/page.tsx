"use client";
import Nav from "@/components/Nav";
import { useAccountingStore } from "@/store/accountingStore";
import { computeIncomeStatement, computeBalanceSheet } from "@/lib/accounting";

export default function Home() {
  const accounts = useAccountingStore((s) => s.accounts);
  const entries = useAccountingStore((s) => s.entries);
  const income = computeIncomeStatement(accounts, entries);
  const bs = computeBalanceSheet(accounts, entries);

  return (
    <>
      <Nav />
      <div className="card-grid">
        <div className="card">
          <div className="kpi"><h3>????????</h3><strong>{accounts.length}</strong></div>
          <p className="small">??? ?????? ???? ????????</p>
        </div>
        <div className="card">
          <div className="kpi"><h3>???? ???????</h3><strong>{entries.length}</strong></div>
          <p className="small">?????? ??? ?????? ???????</p>
        </div>
        <div className="card">
          <h3>???? ?????</h3>
          <div className="kpi mono" style={{fontSize:24}}>{income.netIncome.toLocaleString("ar-EG", {minimumFractionDigits:2})} ?.?</div>
          <p className="small">?????????: {income.totalRevenue.toLocaleString("ar-EG", {minimumFractionDigits:2})} - ?????????: {income.totalExpense.toLocaleString("ar-EG", {minimumFractionDigits:2})}</p>
        </div>
        <div className="card">
          <h3>?????????</h3>
          <div className="small">??????: <strong className="mono">{bs.totalAssets.toLocaleString("ar-EG", {minimumFractionDigits:2})}</strong></div>
          <div className="small">??????: <strong className="mono">{bs.totalLiabilities.toLocaleString("ar-EG", {minimumFractionDigits:2})}</strong></div>
          <div className="small">???? ???????: <strong className="mono">{bs.totalEquity.toLocaleString("ar-EG", {minimumFractionDigits:2})}</strong></div>
        </div>
      </div>
    </>
  );
}
