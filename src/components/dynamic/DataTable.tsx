"use client";

import * as React from "react";

export interface ColumnDef<T> {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  rows: T[];
  getRowKey?: (row: T, index: number) => React.Key;
}

export function DataTable<T>({ columns, rows, getRowKey }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead>
          <tr className="border-b border-th-gray-200">
            {columns.map((col) => (
              <th
                key={col.key}
                className="py-3 pr-6 text-left text-sm font-medium text-th-gray-800 whitespace-nowrap"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={getRowKey ? getRowKey(row, index) : index}
              className="border-b border-th-gray-200 last:border-b-0"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className="py-3 pr-6 text-sm text-th-gray-700"
                >
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
