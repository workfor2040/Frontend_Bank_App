import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import authService from "../service/authService";

function EditFavAcc() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const formik = useFormik({
    initialValues: {
      accountName: "",
      iban: "",
      bank: "",
    },

    enableReinitialize: true, // IMPORTANT for fetched data

    validationSchema: Yup.object({
      accountName: Yup.string().required("Account name is required"),
      iban: Yup.string().required("IBAN is required"),
      bank: Yup.string().required("Bank is required"),
    }),

    onSubmit: async (values, { setSubmitting }) => {
      try {
        await authService.updateFavAccount(id, values);

        toast.success("Account updated successfully");
        navigate("/fav-acc");
      } catch (err) {
        toast.error(err.message || "Update failed");
      } finally {
        setSubmitting(false);
      }
    },
  });

  // 🔥 Fetch existing data
  const fetchDetails = async () => {
    try {
      const res = await authService.getFavAccountById(id);

      formik.setValues({
        accountName: res.accountName || "",
        iban: res.iban || "",
        bank: res.bank || "",
      });
    } catch (err) {
      toast.error(err.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [id]);

  if (loading) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <form
        onSubmit={formik.handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Edit Favorite Account
        </h2>

        {/* Account Name */}
        <input
          name="accountName"
          placeholder="Account Name"
          value={formik.values.accountName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="w-full mb-3 px-3 py-2 border rounded-lg"
        />
        {formik.touched.accountName && formik.errors.accountName && (
          <p className="text-red-500 text-sm">
            {formik.errors.accountName}
          </p>
        )}

        {/* IBAN */}
        <input
          name="iban"
          placeholder="IBAN"
          value={formik.values.iban}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="w-full mb-3 px-3 py-2 border rounded-lg"
        />
        {formik.touched.iban && formik.errors.iban && (
          <p className="text-red-500 text-sm">
            {formik.errors.iban}
          </p>
        )}

        {/* Bank */}
        <input
          name="bank"
          placeholder="Bank"
          value={formik.values.bank}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="w-full mb-4 px-3 py-2 border rounded-lg"
        />
        {formik.touched.bank && formik.errors.bank && (
          <p className="text-red-500 text-sm">
            {formik.errors.bank}
          </p>
        )}

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => navigate("/fav-acc")}
            className="w-full bg-gray-200 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="w-full bg-blue-600 text-white py-2 rounded-lg"
          >
            {formik.isSubmitting ? "Updating..." : "Update"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditFavAcc;