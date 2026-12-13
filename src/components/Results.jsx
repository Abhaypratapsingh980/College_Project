import { read } from "../data";
import { PageTitle } from "./shared";

export default function Results({ user }) {
  const rows = read("sc_results").filter((r) => r.studentId === user.studentId);
  return (
    <>
      <PageTitle title="My Results" subtitle="Your examination performance." />
      <section className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Marks</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.subject}</td>
                  <td>
                    {r.marks}/{r.maxMarks}
                  </td>
                  <td>
                    <b className="status active">{r.grade}</b>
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
