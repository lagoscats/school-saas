type Column<T> = {
  header: string;
  accessor: keyof T | "actions";
};

interface Props<T> {
  data: T[];
  columns: Column<T>[];
  onEdit?: (row: T) => void;
  onDelete?: (id: string) => void;
}

const DataTable = <T extends { id?: string | number }>({
  data,
  columns,
  onEdit,
  onDelete,
}: Props<T>) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-[600px] w-full text-sm">
        <thead className="bg-gray-100 text-left">
          <tr>
            {columns.map((col, index) => (
              <th key={index} className="p-3 font-medium">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t hover:bg-gray-50 transition">
              {columns.map((col, colIndex) => (
                <td key={colIndex} className="p-3">
                  {col.accessor === "actions" ? (
                    <div className="flex gap-3">
                      {onEdit && (
                        <button
                          onClick={() => onEdit(row)}
                          className="text-blue-500 hover:text-blue-700 text-sm font-medium"
                        >
                          Edit
                        </button>
                      )}

                      {onDelete && (
                        <button
                          onClick={() =>
                            row.id !== undefined &&
                            onDelete(String(row.id))
                          }
                          className="text-red-500 hover:text-red-700 text-sm font-medium"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  ) : col.accessor === "type" ? (
                    <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-600 capitalize">
                      {String(row[col.accessor] ?? "")}
                    </span>
                  ) : (
                    String(row[col.accessor] ?? "")
                  )}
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