"use client";
import Nav from "@/components/Nav";
import { useAccountingStore } from "@/store/accountingStore";
import { computeBalanceSheet, computeIncomeStatement, computeTrialBalance } from "@/lib/accounting";

export default function ReportsPage() {
  const accounts = useAccountingStore((s) => s.accounts);
  const entries = useAccountingStore((s) => s.entries);
  const tb = computeTrialBalance(accounts, entries);
  const is = computeIncomeStatement(accounts, entries);
  const bs = computeBalanceSheet(accounts, entries);

  const totalDebit = tb.reduce((s, r) => s + r.debit, 0);
  const totalCredit = tb.reduce((s, r) => s + r.credit, 0);

  return (
    <>
      <Nav />
      <div className="card">
        <h2>????? ????????</h2>
        <table className="table" style={{marginTop:12}}>
          <thead>
            <tr>
              <th>?????</th>
              <th>??????</th>
              <th>????</th>
              <th>????</th>
            </tr>
          </thead>
          <tbody>
            {tb.map((r) => (
              <tr key={r.accountId}>
                <td className="mono">{r.accountCode}</td>
                <td>{r.accountName}</td>
                <td className="mono">{r.debit.toLocaleString("ar-EG", {minimumFractionDigits:2})}</td>
                <td className="mono">{r.credit.toLocaleString("ar-EG", {minimumFractionDigits:2})}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th colSpan={2} style={{textAlign:"end"}}>????????</th>
              <th className="mono">{totalDebit.toLocaleString("ar-EG", {minimumFractionDigits:2})}</th>
              <th className="mono">{totalCredit.toLocaleString("ar-EG", {minimumFractionDigits:2})}</th>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="card" style={{marginTop:16}}>
        <h2>????? ?????</h2>
        <div className="row" style={{marginTop:8}}>
          <div style={{gridColumn:"span 6"}}>?????????</div>
          <div style={{gridColumn:"span 6"}} className="mono">{is.totalRevenue.toLocaleString("ar-EG", {minimumFractionDigits:2})}</div>
          <div style={{gridColumn:"span 6"}}>?????????</div>
          <div style={{gridColumn:"span 6"}} className="mono">{is.totalExpense.toLocaleString("ar-EG", {minimumFractionDigits:2})}</div>
          <hr />
          <div style={{gridColumn:"span 6"}}>???? ?????</div>
          <div style={{gridColumn:"span 6"}} className="mono">{is.netIncome.toLocaleString("ar-EG", {minimumFractionDigits:2})}</div>
        </div>
      </div>

      <div className="card" style={{marginTop:16}}>
        <h2>????????? ????????</h2>
        <div className="row" style={{marginTop:8}}>
          <div style={{gridColumn:"span 6"}}>??????</div>
          <div style={{gridColumn:"span 6"}} className="mono">{bs.totalAssets.toLocaleString("ar-EG", {minimumFractionDigits:2})}</div>
          <div style={{gridColumn:"span 6"}}>??????</div>
          <div style={{gridColumn:"span 6"}} className="mono">{bs.totalLiabilities.toLocaleString("ar-EG", {minimumFractionDigits:2})}</div>
          <div style={{gridColumn:"span 6"}}>???? ???????</div>
          <div style={{gridColumn:"span 6"}} className="mono">{bs.totalEquity.toLocaleString("ar-EG", {minimumFractionDigits:2})}</div>
        </div>
      </div>
    </>
  );
}
