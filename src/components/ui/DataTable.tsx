type Column<T> = {
  header: string;
  accessor: keyof T;
};

interface Props<T> {
  data: T[];
  columns: Column<T>[];
}

const DataTable = <T extends Record<string, any>>({
  data,
  columns,
}: Props<T>) => {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-left">
          <tr>
            {columns.map((col, i) => (
              <th key={i} className="p-3 font-medium">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-t hover:bg-gray-50">
              {columns.map((col, j) => (
                <td key={j} className="p-3">
                  {row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;