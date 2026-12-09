import { cx, formatTime, todayName } from '../lib/utils'

export default function OpeningHours({ hours, compact }) {
  const today = todayName()
  return (
    <table className="w-full text-sm">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {hours.map((row) => (
          <tr key={row.day} className={cx(row.day === today && 'font-bold text-[var(--ink)]')}>
            <th
              scope="row"
              className={cx('py-1.5 pr-4 text-left font-medium', compact && 'py-1')}
            >
              {row.day}
              {row.day === today && (
                <span className="ml-2 rounded-full bg-[var(--highlight)] px-2 py-0.5 text-[10px] font-bold uppercase text-[var(--ink)]">
                  Today
                </span>
              )}
            </th>
            <td className="py-1.5 text-right tabular-nums">
              {formatTime(row.open)} – {formatTime(row.close)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
