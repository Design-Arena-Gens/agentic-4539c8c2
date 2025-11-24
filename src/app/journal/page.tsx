"use client";
import Nav from "@/components/Nav";
import { nanoid } from "nanoid";
import { useMemo, useState } from "react";
import { Account, Entry, EntryLine, useAccountingStore } from "@/store/accountingStore";

function emptyLine(accounts: Account[]): EntryLine {
  return { accountId: accounts[0]?.id ?? "", debit: 0, credit: 0 };
}

export default function JournalPage() {
  const accounts = useAccountingStore((s) => s.accounts);
  const entries = useAccountingStore((s) => s.entries);
  const addEntry = useAccountingStore((s) => s.addEntry);
  const deleteEntry = useAccountingStore((s) => s.deleteEntry);

  const [date, setDate] = useState<string>(new Date().toISOString().slice(0,10));
  const [description, setDescription] = useState<string>("");
  const [lines, setLines] = useState<EntryLine[]>([emptyLine(accounts), emptyLine(accounts)]);

  const totals = useMemo(() => ({
    debit: +lines.reduce((s, l) => s + (l.debit || 0), 0).toFixed(2),
    credit: +lines.reduce((s, l) => s + (l.credit || 0), 0).toFixed(2),
  }), [lines]);

  const balanced = totals.debit === totals.credit && totals.debit > 0;

  const save = () => {
    if (!balanced) return;
    const filtered = lines.filter(l => (l.debit || 0) > 0 || (l.credit || 0) > 0);
    if (filtered.length < 2) return;
    const entry: Entry = { id: nanoid(10), date, description, lines: filtered };
    addEntry(entry);
    setDescription("");
    setLines([emptyLine(accounts), emptyLine(accounts)]);
  };

  const updateLine = (idx: number, patch: Partial<EntryLine>) => {
    setLines((ls) => ls.map((l, i) => (i === idx ? { ...l, ...patch } : l)));
  };

  const addRow = () => setLines((ls) => [...ls, emptyLine(accounts)]);
  const removeRow = (idx: number) => setLines((ls) => ls.filter((_, i) => i !== idx));

  return (
    <>
      <Nav />
      <div className="card">
        <h2>??? ????? ????</h2>
        <div className="row" style={{marginTop:12}}>
          <div style={{gridColumn:"span 3"}}>
            <div className="label">???????</div>
            <input type="date" className="input" value={date} onChange={(e)=>setDate(e.target.value)} />
          </div>
          <div style={{gridColumn:"span 9"}}>
            <div className="label">?????</div>
            <input className="input" value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="??? ?????" />
          </div>
        </div>
        <div style={{marginTop:12}}>
          <table className="table">
            <thead>
              <tr>
                <th style={{width: "45%"}}>??????</th>
                <th style={{width: "20%"}}>????</th>
                <th style={{width: "20%"}}>????</th>
                <th style={{width: "15%"}}></th>
              </tr>
            </thead>
            <tbody>
              {lines.map((line, idx) => (
                <tr key={idx}>
                  <td>
                    <select className="input" value={line.accountId} onChange={(e)=>updateLine(idx, { accountId: e.target.value })}>
                      {accounts.map((a) => (
                        <option key={a.id} value={a.id}>{a.code} ? {a.name}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <input className="input" type="number" min={0} value={line.debit || 0} onChange={(e)=>updateLine(idx, { debit: Number(e.target.value || 0), credit: 0 })} />
                  </td>
                  <td>
                    <input className="input" type="number" min={0} value={line.credit || 0} onChange={(e)=>updateLine(idx, { credit: Number(e.target.value || 0), debit: 0 })} />
                  </td>
                  <td style={{textAlign:"end"}}>
                    <button className="btn" onClick={()=>removeRow(idx)}>??? ???</button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td style={{textAlign:"end"}}><button className="btn" onClick={addRow}>??? ????</button></td>
                <td className="mono">{totals.debit.toLocaleString("ar-EG", {minimumFractionDigits:2})}</td>
                <td className="mono">{totals.credit.toLocaleString("ar-EG", {minimumFractionDigits:2})}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
          {!balanced && (
            <div style={{color:"#f9c851", marginTop:8}}>??? ?? ?????? ?????? ??????? ??? ?????</div>
          )}
          <div style={{marginTop:12, display:"flex", gap:8}}>
            <button className="btn btn-primary" onClick={save} disabled={!balanced}>??? ?????</button>
          </div>
        </div>
      </div>

      <div className="card" style={{marginTop:16}}>
        <h3>?????? ???????</h3>
        <table className="table">
          <thead>
            <tr>
              <th>???????</th>
              <th>?????</th>
              <th>????????</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.id}>
                <td className="mono">{e.date}</td>
                <td>{e.description}</td>
                <td>
                  {e.lines.map((l, i) => {
                    const acc = accounts.find(a => a.id === l.accountId);
                    return (
                      <div key={i} className="small">
                        {acc?.code} ? {acc?.name}: {l.debit ? `???? ${l.debit}` : l.credit ? `???? ${l.credit}` : 0}
                      </div>
                    );
                  })}
                </td>
                <td style={{textAlign:"end"}}>
                  <button className="btn btn-danger" onClick={()=>deleteEntry(e.id)}>???</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
