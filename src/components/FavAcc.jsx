import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../service/authService";

function FavAcc() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [size] = useState(5); // default 5
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const fetchFavAccounts = async () => {
    setLoading(true);
    try {
      const res = await authService.getFavAccounts(page, size);
      setData(res.content || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await authService.deleteFavAccount(id);
      fetchFavAccounts(); // refresh after delete
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFavAccounts();
  }, [page]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Favorite Accounts
          </h2>

          <button
            onClick={() => navigate("/add-fav-acc")}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            + Add Account
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto bg-white rounded-xl shadow">
          <table className="min-w-full text-sm text-left">

            {/* Header */}
            <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>

            {/* Body */}
            <tbody className="divide-y">
              {loading ? (
                <tr>
                  <td colSpan="3" className="text-center py-6">
                    Loading...
                  </td>
                </tr>
              ) : data.length > 0 ? (
                data.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {item.id}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {item.name}
                    </td>

                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() =>
                          navigate(`/edit-fav-acc/${item.id}`)
                        }
                        className="px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded hover:bg-blue-200"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="px-3 py-1 text-sm bg-red-100 text-red-600 rounded hover:bg-red-200"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="3"
                    className="text-center py-6 text-gray-500"
                  >
                    No favorite accounts found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>

          <span className="text-gray-600 font-medium">
            Page {page}
          </span>

          <button
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default FavAcc;