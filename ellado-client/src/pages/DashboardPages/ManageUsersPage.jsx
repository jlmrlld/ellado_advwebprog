import { useEffect, useState } from "react";
import Button from "../../components/Button";
import {
  fetchUsers,
  adminCreateUser,
  adminUpdateUser,
  updateUserStatus,
} from "../../services/UsersService";

const inputClasses =
  "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#001F3F]";

const emptyForm = {
  name: "",
  email: "",
  password: "",
  contact_number: "",
  role: "Customer",
  is_active: true,
};

const ManageUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingUser, setEditingUser] = useState(null);
  const [viewingUser, setViewingUser] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await fetchUsers();
      setUsers(response.data);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Failed to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "contact_number") {
      const numbers = value.replace(/\D/g, "").slice(0, 11);

      setForm((prev) => ({
        ...prev,
        [name]: numbers,
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    setFieldErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const errors = {};

    if (!form.name.trim()) {
      errors.name = "Name is required.";
    } else if (form.name.trim().length < 3) {
      errors.name = "Name must be at least 3 characters.";
    }

    if (!form.email.trim()) {
      errors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      errors.email = "Enter a valid email address.";
    }

    if (!editingUser) {
      if (!form.password) {
        errors.password = "Password is required.";
      } else if (form.password.length < 8) {
        errors.password = "Password must be at least 8 characters.";
      }
    }

    if (!form.contact_number) {
      errors.contact_number = "Contact number is required.";
    } else if (form.contact_number.length !== 11) {
      errors.contact_number =
        "Contact number must be exactly 11 digits.";
    } else if (!form.contact_number.startsWith("09")) {
      errors.contact_number =
        "Contact number must start with 09.";
    }

    if (!form.role) {
      errors.role = "Role is required.";
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const openAddModal = () => {
    setEditingUser(null);
    setForm(emptyForm);
    setFieldErrors({});
    setError("");
    setShowModal(true);
  };

  const openEditModal = (user) => {
    setEditingUser(user);

    setForm({
      name: user.name || "",
      email: user.email || "",
      password: "",
      contact_number: user.contact_number || "",
      role: user.role || "Customer",
      is_active: user.is_active ?? true,
    });

    setFieldErrors({});
    setError("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingUser(null);
    setForm(emptyForm);
    setFieldErrors({});
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setSaving(true);
      setError("");

      if (editingUser) {
        const response = await adminUpdateUser(
          editingUser._id,
          {
            name: form.name.trim(),
            email: form.email.trim(),
            contact_number: form.contact_number,
            role: form.role,
          }
        );

        setUsers((prev) =>
          prev.map((user) =>
            user._id === editingUser._id
              ? response.data.user
              : user
          )
        );
      } else {
        const response = await adminCreateUser({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          contact_number: form.contact_number,
          role: form.role,
          is_active: form.is_active,
        });

        setUsers((prev) => [...prev, response.data.user]);
      }

      closeModal();
    } catch (err) {
      console.error(err);

      const backendErrors = err.response?.data?.errors;

      if (Array.isArray(backendErrors)) {
        const errors = {};

        backendErrors.forEach((item) => {
          if (item.path) {
            errors[item.path] = item.msg;
          }
        });

        setFieldErrors(errors);
      }

      setError(
        err.response?.data?.message ||
          "Failed to save user."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (user) => {
    try {
      const response = await updateUserStatus(
        user._id,
        !user.is_active
      );

      setUsers((prev) =>
        prev.map((item) =>
          item._id === user._id
            ? response.data.user
            : item
        )
      );
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Failed to update user status."
      );
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-black text-zinc-900">
            Manage Users
          </h1>

          <Button
            onClick={openAddModal}
            variant="primary"
            className="rounded-2xl px-6 py-4 text-sm font-bold uppercase tracking-widest text-white hover:bg-[#00335F]"
          >
            Add User
          </Button>
        </div>

        {error && !showModal && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
          {loading ? (
            <div className="p-10 text-center text-zinc-500">
              Loading users...
            </div>
          ) : users.length === 0 ? (
            <div className="p-10 text-center text-zinc-500">
              No users found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-zinc-50">
                  <tr>
                    <th className="px-5 py-3 text-xs font-bold uppercase text-zinc-500">
                      Name
                    </th>

                    <th className="px-5 py-3 text-xs font-bold uppercase text-zinc-500">
                      Email
                    </th>

                    <th className="px-5 py-3 text-xs font-bold uppercase text-zinc-500">
                      Contact
                    </th>

                    <th className="px-5 py-3 text-xs font-bold uppercase text-zinc-500">
                      Role
                    </th>

                    <th className="px-5 py-3 text-xs font-bold uppercase text-zinc-500">
                      Status
                    </th>

                    <th className="px-5 py-3 text-right text-xs font-bold uppercase text-zinc-500">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-zinc-100">
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td className="px-5 py-4 font-semibold">
                        {user.name}
                      </td>

                      <td className="px-5 py-4 text-sm text-zinc-600">
                        {user.email}
                      </td>

                      <td className="px-5 py-4 text-sm text-zinc-600">
                        {user.contact_number || "—"}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold">
                          {user.role}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            user.is_active
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-600"
                          }`}
                        >
                          {user.is_active
                            ? "Active"
                            : "Inactive"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <Button
                            onClick={() =>
                              setViewingUser(user)
                            }
                            className="rounded-lg !bg-zinc-100 px-3 py-2 text-xs font-bold !text-zinc-700"
                          >
                            View
                          </Button>

                          <Button
                            onClick={() =>
                              openEditModal(user)
                            }
                            variant="primary"
                            className="rounded-lg px-3 py-2 text-xs font-bold !text-white"
                          >
                            Edit
                          </Button>

                          <Button
                            onClick={() =>
                              handleStatusChange(user)
                            }
                            className="rounded-lg !bg-zinc-100 px-3 py-2 text-xs font-bold !text-zinc-700"
                          >
                            {user.is_active
                              ? "Deactivate"
                              : "Activate"}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                {editingUser ? "Edit User" : "Add User"}
              </h2>

              <button
                onClick={closeModal}
                className="text-xl text-zinc-400"
              >
                ×
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div>
                <label className="text-sm font-semibold">
                  Name
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="Full name"
                />

                {fieldErrors.name && (
                  <p className="mt-1 text-xs text-red-500">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="text-sm font-semibold">
                  Email
                </label>

                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="Email address"
                />

                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-red-500">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              {!editingUser && (
                <div>
                  <label className="text-sm font-semibold">
                    Password
                  </label>

                  <input
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    className={inputClasses}
                    placeholder="Password"
                  />

                  {fieldErrors.password && (
                    <p className="mt-1 text-xs text-red-500">
                      {fieldErrors.password}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label className="text-sm font-semibold">
                  Contact Number
                </label>

                <input
                  name="contact_number"
                  type="tel"
                  inputMode="numeric"
                  value={form.contact_number}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="09XXXXXXXXX"
                  maxLength={11}
                />

                {fieldErrors.contact_number && (
                  <p className="mt-1 text-xs text-red-500">
                    {fieldErrors.contact_number}
                  </p>
                )}
              </div>

              <div>
                <label className="text-sm font-semibold">
                  Role
                </label>

                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className={inputClasses}
                >
                  <option value="Customer">
                    Customer
                  </option>
                  <option value="Admin">
                    Admin
                  </option>
                </select>
              </div>

              {!editingUser && (
                <div>
                  <label className="text-sm font-semibold">
                    Status
                  </label>

                  <select
                    value={form.is_active ? "true" : "false"}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        is_active:
                          e.target.value === "true",
                      }))
                    }
                    className={inputClasses}
                  >
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                  </select>
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 rounded-lg border border-zinc-200 py-2.5 text-sm font-bold"
                >
                  Cancel
                </button>

                <Button
                  type="submit"
                  disabled={saving}
                  variant="primary"
                  className="flex-1 rounded-lg py-2.5 text-sm font-bold"
                >
                  {saving
                    ? "Saving..."
                    : editingUser
                    ? "Save Changes"
                    : "Create User"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Modal */}
      {viewingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                User Details
              </h2>

              <button
                onClick={() => setViewingUser(null)}
                className="text-xl text-zinc-400"
              >
                ×
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs text-zinc-400">
                  Name
                </p>
                <p className="font-semibold">
                  {viewingUser.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-400">
                  Email
                </p>
                <p className="font-semibold">
                  {viewingUser.email}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-400">
                  Contact Number
                </p>
                <p className="font-semibold">
                  {viewingUser.contact_number || "—"}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-400">
                  Role
                </p>
                <p className="font-semibold">
                  {viewingUser.role}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-400">
                  Status
                </p>
                <p
                  className={
                    viewingUser.is_active
                      ? "font-semibold text-green-600"
                      : "font-semibold text-red-600"
                  }
                >
                  {viewingUser.is_active
                    ? "Active"
                    : "Inactive"}
                </p>
              </div>
            </div>

            <button
              onClick={() => setViewingUser(null)}
              className="mt-6 w-full rounded-lg bg-[#001F3F] py-2.5 text-sm font-bold text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsersPage;