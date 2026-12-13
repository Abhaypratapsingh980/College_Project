import { feeStructures, findFeeStructure, money, read } from "../data";
import { PageTitle } from "./shared";

export default function Fees({ user }) {
  const p = read("sc_payments");
  const rows =
    user.role === "student"
      ? p.filter((x) => x.studentId === user.studentId)
      : p;
  const student =
    user.role === "student"
      ? read("sc_students").find((s) => s.id === user.studentId)
      : null;
  const studentFee = findFeeStructure(student?.courseId);

  return (
    <>
      <PageTitle
        title="Fee Management"
        subtitle="Check annual course fees and track payments."
        action={
          user.role === "accountant" && (
            <button className="primary-btn">+ Record payment</button>
          )
        }
      />
      {user.role === "student" && (
        <section className="panel fee-summary">
          <div className="panel-head">
            <h3>Your Annual Course Fee</h3>
          </div>
          <p>
            {student && studentFee ? (
              <>
                {student.courseId}: <strong>{money(studentFee.annualFee)}</strong>{" "}
                per year
              </>
            ) : (
              "Your course fee structure is not available. Please contact the college office."
            )}
          </p>
        </section>
      )}
      <section className="panel fee-structure">
        <div className="panel-head">
          <h3>Annual Course Fee Structure</h3>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Course</th>
                <th>Fee period</th>
                <th>Course fee</th>
              </tr>
            </thead>
            <tbody>
              {feeStructures.map((structure) => (
                <tr key={structure.course}>
                  <td>{structure.course}</td>
                  <td>Per year</td>
                  <td>{money(structure.annualFee)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="panel">
        <div className="panel-head">
          <h3>Payment History</h3>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Receipt</th>
                <th>Student</th>
                <th>Total Fee</th>
                <th>Paid</th>
                <th>Balance</th>
                <th>Method</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.receipt}</td>
                  <td>{r.studentId}</td>
                  <td>{money(r.totalFee)}</td>
                  <td>{money(r.paidAmount)}</td>
                  <td>{money(r.totalFee - r.paidAmount)}</td>
                  <td>{r.method}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
