import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import authService from "../service/authService";
function Login() {
  const navigate = useNavigate();

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
        await authService.login(values.customerId);

      toast.success("Login successful");
      navigate("/fav-acc");
    } catch (err) {
      toast.error(err.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  const formik = useFormik({
    initialValues: { customerId: "" },
    validationSchema: Yup.object({
      customerId: Yup.string()
        .min(3, "Customer ID must be at least 3 characters")
        .required("Customer ID is required"),
    }),
    onSubmit: handleSubmit,
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={formik.handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-md w-80"
      >
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Login
        </h2>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Customer ID
          </label>

          <input
            type="text"
            name="customerId"
            placeholder="Enter Customer ID"
            value={formik.values.customerId}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {formik.touched.customerId && formik.errors.customerId && (
            <p className="text-red-500 text-sm mt-1">
              {formik.errors.customerId}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={formik.isSubmitting}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {formik.isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;