import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import authService from "../service/authService";

function AddFavAcc() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      accountName: "",
      iban: "",
      bank: "",
    },

    validationSchema: Yup.object({
      accountName: Yup.string()
        .min(3, "Account name must be at least 3 characters")
        .required("Account name is required"),

      iban: Yup.string()
        .min(10, "IBAN must be at least 10 characters")
        .required("IBAN is required"),

      bank: Yup.string()
        .required("Bank name is required"),
    }),

    onSubmit: async (values, { setSubmitting }) => {
      try {
        await authService.addFavAccount(values);

        toast.success("Account added successfully");
        navigate("/fav-acc");
      } catch (err) {
        toast.error(err.message || "Failed to add account");
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <form
        onSubmit={formik.handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Add Favorite Account
        </h2>

        {/* Account Name */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Account Name
          </label>

          <input
            type="text"
            name="accountName"
            value={formik.values.accountName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Enter account name"
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />

          {formik.touched.accountName && formik.errors.accountName && (
            <p className="text-red-500 text-sm mt-1">
              {formik.errors.accountName}
            </p>
          )}
        </div>

        {/* IBAN */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            IBAN Number
          </label>

          <input
            type="text"
            name="iban"
            value={formik.values.iban}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Enter IBAN"
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />

          {formik.touched.iban && formik.errors.iban && (
            <p className="text-red-500 text-sm mt-1">
              {formik.errors.iban}
            </p>
          )}
        </div>

        {/* Bank */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">
            Bank
          </label>

          <input
            type="text"
            name="bank"
            value={formik.values.bank}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Enter bank name"
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />

          {formik.touched.bank && formik.errors.bank && (
            <p className="text-red-500 text-sm mt-1">
              {formik.errors.bank}
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate("/fav-acc")}
            className="w-full bg-gray-200 py-2 rounded-lg hover:bg-gray-300"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            {formik.isSubmitting ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddFavAcc;