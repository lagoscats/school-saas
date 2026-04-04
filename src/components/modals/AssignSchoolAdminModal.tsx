import { useState } from "react";
import { assignSchoolAdmin } from "@/services/schoolService";

interface Props {
  schools: any[];
  users: any[];
  onClose: () => void;
  onSuccess: () => void;
}

const AssignSchoolAdminModal = ({
  schools,
  users,
  onClose,
  onSuccess,
}: Props) => {
  const [userId, setUserId] = useState("");
  const [schoolId, setSchoolId] = useState("");

  const handleSubmit = async () => {
    try {
      await assignSchoolAdmin(userId, schoolId);
      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      alert("Failed to assign school admin");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-[400px] space-y-4">

        <h2 className="text-lg font-semibold">Assign School Admin</h2>

        {/* Select User */}
        <select
          className="w-full border p-2 rounded"
          onChange={(e) => setUserId(e.target.value)}
        >
          <option value="">Select User</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.email}
            </option>
          ))}
        </select>

        {/* Select School */}
        <select
          className="w-full border p-2 rounded"
          onChange={(e) => setSchoolId(e.target.value)}
        >
          <option value="">Select School</option>
          {schools.map((school) => (
            <option key={school.id} value={school.id}>
              {school.name}
            </option>
          ))}
        </select>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 border rounded">
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Assign
          </button>
        </div>

      </div>
    </div>
  );
};

export default AssignSchoolAdminModal;