import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button.jsx";
import {
  updateUser,
  changePassword,
} from "../../services/UsersService.js";

const ProfilePage = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  useEffect(() => {
    const userData = localStorage.getItem("user");

    if (!userData) {
      navigate("/auth/signin");
      return;
    }

    try {
      const data = JSON.parse(userData);
      const loggedInUser = data.user || data;

      setUser(loggedInUser);
      setName(loggedInUser.name || "");
      setEmail(loggedInUser.email || "");
      setContactNumber(loggedInUser.contact_number || "");
    } catch (err) {
      console.error(err);
      navigate("/auth/signin");
    }
  }, [navigate]);

  // Validate profile
  const validateProfile = () => {
    const errors = {};

    if (!name.trim()) {
      errors.name = "Name is required.";
    } else if (name.trim().length < 2) {
      errors.name = "Name must be at least 2 characters.";
    }

    if (!email.trim()) {
      errors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Enter a valid email address.";
    }

    if (
      contactNumber.trim() &&
      !/^[0-9+\-\s()]{7,20}$/.test(contactNumber)
    ) {
      errors.contactNumber = "Enter a valid contact number.";
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleEdit = () => {
    setEditing(true);
    setMessage("");
    setError("");
    setFieldErrors({});
  };

  const handleCancel = () => {
    setEditing(false);
    setError("");
    setFieldErrors({});

    setName(user.name || "");
    setEmail(user.email || "");
    setContactNumber(user.contact_number || "");

    setShowPasswordForm(false);
    setPasswordError("");
    setPasswordMessage("");
  };

  // Save profile
  const handleSave = async (e) => {
    e.preventDefault();

    if (!validateProfile()) return;

    try {
      setError("");
      setMessage("");

      const response = await updateUser(user.id, {
        name: name.trim(),
        email: email.trim(),
        contact_number: contactNumber.trim(),
      });

      const updatedUser = response.data.user || response.data;

      setUser(updatedUser);

      const currentStorage = JSON.parse(
        localStorage.getItem("user")
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...currentStorage,
          user: updatedUser,
        })
      );

      setEditing(false);
      setMessage("Profile updated successfully.");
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
        setError(backendErrors[0]?.msg || "Please check your information.");
      } else {
        setError(
          err.response?.data?.message ||
            "Failed to update profile."
        );
      }
    }
  };

  // change password
  const handleChangePassword = async () => {
    setPasswordError("");
    setPasswordMessage("");

    if (!currentPassword) {
      setPasswordError("Current password is required.");
      return;
    }

    if (!newPassword) {
      setPasswordError("New password is required.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError(
        "New password must be at least 8 characters."
      );
      return;
    }

    if (!confirmPassword) {
      setPasswordError("Please confirm your new password.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }

    try {
      setPasswordSaving(true);

      await changePassword(user.id, {
        currentPassword,
        newPassword,
      });

      setPasswordMessage("Password changed successfully.");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setShowPasswordForm(false);
    } catch (err) {
      setPasswordError(
        err.response?.data?.message ||
          "Failed to change password."
      );
    } finally {
      setPasswordSaving(false);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.clear();
    navigate("/auth/signin");
  };

  if (!user) {
    return (
      <div className="p-10 text-center text-zinc-500">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-10">
      <div className="mx-auto max-w-3xl">

        <h1 className="mb-6 text-3xl font-black text-zinc-900">
          My Profile
        </h1>

        <div className="rounded-2xl bg-white p-6 shadow-sm">

          {/* Profile Header */}
          <div className="mb-8 flex items-center gap-4">
            <div>
              <h2 className="text-xl font-bold text-zinc-900">
                {user.name}
              </h2>

              <p className="text-sm text-zinc-500">
                {user.email}
              </p>

              <p className="text-xs font-bold uppercase text-[#FF9D00]">
                {user.role}
              </p>
            </div>
          </div>

          {/* Messages */}
          {message && (
            <p className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {message}
            </p>
          )}

          {error && (
            <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {/* Edit Button */}
          {!editing && (
            <>
              <div className="space-y-4">
                <Info label="Full Name" value={user.name} />
                <Info label="Email" value={user.email} />
                <Info
                  label="Contact Number"
                  value={user.contact_number || "Not provided"}
                />
                <Info label="Account Type" value={user.role} />
              </div>

              <Button
                onClick={handleEdit}
                variant="primary"
                className="mt-6 w-full rounded-2xl bg-[#001F3F] py-4 text-white"
              >
                Edit Profile
              </Button>
            </>
          )}

          {/* Edit Form */}
          {editing && (
            <form onSubmit={handleSave} className="space-y-4">

              <Field
                label="Full Name"
                value={name}
                onChange={setName}
                error={fieldErrors.name}
              />

              <Field
                label="Email Address"
                type="email"
                value={email}
                onChange={setEmail}
                error={fieldErrors.email}
              />

              <Field
                label="Contact Number"
                value={contactNumber}
                onChange={setContactNumber}
                error={fieldErrors.contactNumber}
              />

              {/* Change Password */}
              {!showPasswordForm && (
                <Button
                  type="button"
                  onClick={() => {
                    setShowPasswordForm(true);
                    setPasswordError("");
                    setPasswordMessage("");
                  }}
                  className="w-full rounded-xl border border-[#001F3F] py-3 font-bold text-[#001F3F]"
                >
                  Change Password
                </Button>
              )}

              {showPasswordForm && (
                <div className="space-y-4 rounded-xl bg-zinc-50 p-4">

                  <h3 className="font-bold text-zinc-900">
                    Change Password
                  </h3>

                  {passwordError && (
                    <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                      {passwordError}
                    </p>
                  )}

                  {passwordMessage && (
                    <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                      {passwordMessage}
                    </p>
                  )}

                  <PasswordField
                    label="Current Password"
                    value={currentPassword}
                    onChange={setCurrentPassword}
                    show={showPassword}
                    setShow={setShowPassword}
                  />

                  <PasswordField
                    label="New Password"
                    value={newPassword}
                    onChange={setNewPassword}
                    show={showPassword}
                    setShow={setShowPassword}
                  />

                  <PasswordField
                    label="Confirm New Password"
                    value={confirmPassword}
                    onChange={setConfirmPassword}
                    show={showPassword}
                    setShow={setShowPassword}
                  />

                  <Button
                    type="button"
                    onClick={handleChangePassword}
                    disabled={passwordSaving}
                    variant="primary"
                    className="w-full rounded-xl bg-[#001F3F] py-3 font-bold text-white disabled:opacity-50"
                  >
                    {passwordSaving
                      ? "Changing..."
                      : "Change Password"}
                  </Button>

                  <Button
                    type="button"
                    onClick={() => {
                      setShowPasswordForm(false);
                      setPasswordError("");
                      setPasswordMessage("");
                      setCurrentPassword("");
                      setNewPassword("");
                      setConfirmPassword("");
                    }}
                    variant="secondary"
                    className="w-full rounded-xl border py-3 font-bold text-zinc-700"
                  >
                    Cancel
                  </Button>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  className="flex-1 rounded-xl bg-[#001F3F] py-3 font-bold text-white"
                >
                  Save Changes
                </Button>

                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleCancel}
                  className="flex-1 rounded-xl border py-3 font-bold text-zinc-700"
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}

          {/* Logout */}
          {!editing && (
            <Button
              onClick={handleLogout}
              variant="secondary"
              className="mt-4 w-full rounded-xl border border-red-200 bg-red-50 py-3 font-bold text-red-600"
            >
              Sign Out
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

// information display
const Info = ({ label, value }) => (
  <div className="rounded-xl bg-zinc-50 p-4">
    <p className="text-xs font-bold uppercase text-zinc-400">
      {label}
    </p>
    <p className="mt-1 font-semibold text-zinc-900">
      {value}
    </p>
  </div>
);

// text field
const Field = ({
  label,
  type = "text",
  value,
  onChange,
  error,
}) => (
  <div>
    <label className="text-xs font-bold uppercase text-zinc-500">
      {label}
    </label>

    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`mt-1 w-full rounded-xl border ${
        error ? "border-red-400" : "border-zinc-200"
      } px-4 py-3 outline-none focus:border-[#001F3F]`}
    />

    {error && (
      <p className="mt-1 text-xs text-red-500">
        {error}
      </p>
    )}
  </div>
);

// password field
const PasswordField = ({
  label,
  value,
  onChange,
  show,
  setShow,
}) => (
  <div>
    <label className="text-xs font-bold uppercase text-zinc-500">
      {label}
    </label>

    <div className="mt-1 flex">
      <input
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-l-xl border border-zinc-200 px-4 py-3 outline-none focus:border-[#001F3F]"
      />

      <button
        type="button"
        onClick={() => setShow(!show)}
        className="rounded-r-xl border border-l-0 border-zinc-200 px-4 text-sm text-zinc-500"
      >
        {show ? "Hide" : "Show"}
      </button>
    </div>
  </div>
);

export default ProfilePage;