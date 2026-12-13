import { read } from "../data";
import { PageTitle } from "./shared";

export default function Examinations() {
  const rows = read("sc_examinations");
  return (
    <>
      <PageTitle
        title="Examinations & Results"
        subtitle="Manage examinations and published marks."
      />
      <section className="panel">
        <div className="panel-head">
          <h3>Examinations</h3>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Exam</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.name}</td>
                  <td>{r.subject}</td>
                  <td>{r.date}</td>
                  <td>
                    <b className="status scheduled">{r.status}</b>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
