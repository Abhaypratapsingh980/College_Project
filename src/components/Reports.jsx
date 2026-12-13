import { useMemo } from "react";
import { Building2, ClipboardCheck, UsersRound, WalletCards } from "lucide-react";
import { calculateTotal, money, read } from "../data";
import { PageTitle, StatCard } from "./shared";

export default function Reports() {
  const payments = read("sc_payments");
  const feeCollected = useMemo(
    () => calculateTotal(payments, "paidAmount"),
    [payments],
  );
  return (
    <>
      <PageTitle
        title="Reports & Analytics"
        subtitle="Institution-wide statistics and insights."
      />
      <div className="stats-grid">
        <StatCard
          icon={UsersRound}
          label="Students"
          value={read("sc_students").length}
          color="blue"
        />
        <StatCard
          icon={Building2}
          label="Departments"
          value={read("sc_departments").length}
          color="purple"
        />
        <StatCard
          icon={WalletCards}
          label="Fee Collected"
          value={money(feeCollected)}
          color="green"
        />
        <StatCard
          icon={ClipboardCheck}
          label="Attendance"
          value="84%"
          color="orange"
        />
      </div>
      <section className="panel">
        <div className="panel-head">
          <h3>Department Overview</h3>
          <button
            className="secondary-btn"
            onClick={() => {
              const csv = read("sc_departments")
                .map((d) => `${d.id},${d.name},${d.head}`)
                .join("\n");
              const a = document.createElement("a");
              a.href = URL.createObjectURL(
                new Blob([csv], { type: "text/csv" }),
              );
              a.download = "departments.csv";
              a.click();
            }}
          >
            Export CSV
          </button>
        </div>
        <div className="overview">
          {read("sc_departments").map((d) => (
            <div key={d.id}>
              <strong>{d.name}</strong>
              <span>{d.head}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
