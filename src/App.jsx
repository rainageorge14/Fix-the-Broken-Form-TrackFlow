import { useState } from "react";
import { submitBugReport } from "./api";
import "./index.css";

const EMPTY_FORM = {
  title: "",
  severity: "",
  description: "",
  stepsCount: 0,
};

export default function App() {
  const [form, setForm] = useState(EMPTY_FORM);

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [successId, setSuccessId] = useState(null);

  // ✅ Validation
  const validate = (data) => {
    const errs = {};

    if (!data.title.trim()) {
      errs.title = "Bug title is required.";
    }

    if (!data.severity) {
      errs.severity = "Please select a severity.";
    }

    if (!data.description.trim()) {
      errs.description = "Description is required.";
    }

    if (Number(data.stepsCount) < 0) {
      errs.stepsCount = "Steps count cannot be negative.";
    }

    return errs;
  };

  // ✅ Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear specific field error
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setServerError("");
  };

  // ✅ Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccessId(null);
    setServerError("");

    // Run validation
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    try {
      const result = await submitBugReport(form);

      setSuccessId(result.id);

      // Reset form
      setForm(EMPTY_FORM);

      // Clear errors
      setErrors({});
    } catch (err) {
      // Handle field-specific server errors
      if (err.field) {
        setErrors({
          [err.field]: err.message,
        });
      } else {
        setServerError(err.message || "Something went wrong.");
      }
    } finally {
      // Always stop loading
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>TrackFlow Bug Report</h1>

      {/* Server Error */}
      {serverError && (
        <div className="error-banner">
          {serverError}
        </div>
      )}

      {/* Success Message */}
      {successId && (
        <div className="success-banner">
          Bug submitted successfully. ID: {successId}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* TITLE */}
        <div className="field">
          <label>Bug Title</label>

          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter bug title"
            style={
              errors.title
                ? { borderColor: "red" }
                : {}
            }
          />

          {errors.title && (
            <p className="error-text">
              {errors.title}
            </p>
          )}
        </div>

        {/* SEVERITY */}
        <div className="field">
          <label>Severity</label>

          <select
            name="severity"
            value={form.severity}
            onChange={handleChange}
            style={
              errors.severity
                ? { borderColor: "red" }
                : {}
            }
          >
            <option value="">Select Severity</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>

          {errors.severity && (
            <p className="error-text">
              {errors.severity}
            </p>
          )}
        </div>

        {/* DESCRIPTION */}
        <div className="field">
          <label>Description</label>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the bug"
            rows="5"
            style={
              errors.description
                ? { borderColor: "red" }
                : {}
            }
          />

          {errors.description && (
            <p className="error-text">
              {errors.description}
            </p>
          )}
        </div>

        {/* STEPS COUNT */}
        <div className="field">
          <label>Steps Count</label>

          <input
            type="number"
            name="stepsCount"
            value={form.stepsCount}
            onChange={handleChange}
            min="0"
            style={
              errors.stepsCount
                ? { borderColor: "red" }
                : {}
            }
          />

          {errors.stepsCount && (
            <p className="error-text">
              {errors.stepsCount}
            </p>
          )}
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Submitting..."
            : "Submit Bug Report"}
        </button>
      </form>
    </div>
  );
}