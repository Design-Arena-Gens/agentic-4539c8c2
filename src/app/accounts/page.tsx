"use client";
import Nav from "@/components/Nav";
import { nanoid } from "nanoid";
import { Account, AccountType, useAccountingStore } from "@/store/accountingStore";
import { useMemo, useState } from "react";

const typeOptions: { value: AccountType; label: string }[] = [
  { value: "asset", label: "????" },
  { value: "liability", label: "????" },
  { value: "equity", label: "???? ?????" },
  { value: "revenue", label: "???????" },
  { value: "expense", label: "???????" },
];

export default function AccountsPage() {
  const accounts = useAccountingStore((s) => s.accounts);
  const addAccount = useAccountingStore((s) => s.addAccount);
  const updateAccount = useAccountingStore((s) => s.updateAccount);
  const deleteAccount = useAccountingStore((s) => s.deleteAccount);

  const [form, setForm] = useState<Pick<Account, "code" | "name" | "type">>({ code: "", name: "", type: "asset" });
  const [editingId, setEditingId] = useState<string | null>(null);

  const sorted = useMemo(() => [...accounts].sort((a,b) => a.code.localeCompare(b.code, "ar")), [accounts]);

  const submit = () => {
    if (!form.code.trim() || !form.name.trim()) return;
    if (editingId) {
      updateAccount({ id: editingId, ...form });
      setEditingId(null);
    } else {
      addAccount({ id: nanoid(8), ...form });
    }
    setForm({ code: "", name: "", type: "asset" });
  };

  const startEdit = (a: Account) => {
    setEditingId(a.id);
    setForm({ code: a.code, name: a.name, type: a.type });
  };

  return (
    <>
      <Nav />
      <div className="card">
        <h2>???? ????????</h2>
        <div className="row" style={{marginTop:12}}>
          <div style={{gridColumn:"span 3"}}>
            <div className="label">?????</div>
            <input className="input" value={form.code} onChange={(e)=>setForm({...form, code: e.target.value})} placeholder="????: 1101" />
          </div>
          <div style={{gridColumn:"span 5"}}>
            <div className="label">?????</div>
            <input className="input" value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} placeholder="????: ???" />
          </div>
          <div style={{gridColumn:"span 2"}}>
            <div className="label">?????</div>
            <select className="input" value={form.type} onChange={(e)=>setForm({...form, type: e.target.value as AccountType})}>
              {typeOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          <div style={{gridColumn:"span 2", display:"flex", alignItems:"end"}}>
            <button className="btn btn-primary" onClick={submit}>{editingId ? "?????" : "?????"}</button>
          </div>
        </div>
      </div>

      <div className="card" style={{marginTop:16}}>
        <table className="table">
          <thead>
            <tr>
              <th>?????</th>
              <th>?????</th>
              <th>?????</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((a) => (
              <tr key={a.id}>
                <td className="mono">{a.code}</td>
                <td>{a.name}</td>
                <td>{typeOptions.find(t=>t.value===a.type)?.label}</td>
                <td style={{textAlign:"end"}}>
                  <button className="btn" onClick={()=>startEdit(a)}>?????</button>{" "}
                  <button className="btn btn-danger" onClick={()=>deleteAccount(a.id)}>???</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
