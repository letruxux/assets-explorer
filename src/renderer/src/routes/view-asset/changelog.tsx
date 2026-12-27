import { Asset } from "@shared/types";
import { relativeDate } from "@shared/utils";
import { ReactNode } from "react";

export function Changelog({ asset }: { asset: Asset }): ReactNode {
  if (asset.changelog.length === 0) return null;

  return (
    <>
      <h2 className="pt-4 pb-2 text-2xl font-bold">Changelog</h2>

      <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
        <table className="table">
          <tbody>
            {asset.changelog
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((c) => (
                <tr key={c.name} className="group">
                  <td>
                    <a href={c.page_url} rel="noreferrer" target="_blank">
                      <span className="badge group-first:badge-primary">{c.name}</span>
                    </a>
                  </td>
                  <td>
                    {c.description}{" "}
                    {c.date && (
                      <span className="text-sm text-base-content/70">({relativeDate(c.date)})</span>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
