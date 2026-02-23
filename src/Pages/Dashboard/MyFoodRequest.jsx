import React, { useContext, useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../Providers/AuthContext';
import useAxiosSecure from '../../hooks/useAxiosSecure';

const MyFoodRequest = () => {
    const { user } = useContext(AuthContext);
    const [myRequests, setMyRequests] = useState([]);
    const axiosSecure = useAxiosSecure();

    useEffect(() => {
        if (!user?.email) return;
        axiosSecure
            .get(`/food-request?userEmail=${user.email}`)
            .then((res) => setMyRequests(res.data))
            .catch((err) => console.error(err));
    }, [axiosSecure, user?.email]);

    const handleRemoveRequest = (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to recover this request!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#2563eb',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!',
        }).then((result) => {
            if (result.isConfirmed) {
                axiosSecure.delete(`/food-request/${id}`).then((res) => {
                    if (res.data.deletedCount > 0) {
                        Swal.fire('Deleted!', 'Your request has been removed.', 'success');
                        setMyRequests(myRequests.filter((req) => req._id !== id));
                    }
                });
            }
        });
    };

    return (
        <div className="min-h-screen bg-base-200 py-12 text-base-content">
            <div className="w-full max-w-6xl mx-auto bg-base-100 rounded-xl shadow-lg p-8 border border-base-300">
                <h2 className="text-3xl font-semibold text-center text-base-content mb-6">
                    🥗 My Food Requests ({myRequests.length})
                </h2>

                {myRequests.length === 0 ? (
                    <p className="text-center text-base-content/50 font-medium">No food requests yet.</p>
                ) : (
                    <div className="overflow-x-auto rounded-lg border border-base-300 shadow-lg">
                        <table className="table w-full text-base-content">
                            <thead className="bg-base-200  text-base-content text-sm uppercase tracking-wide">
                                <tr>
                                    <th className="py-3 px-4 text-left">#</th>
                                    <th className="py-3 px-4 text-left">User</th>
                                    <th className="py-3 px-4 text-left">Location</th>
                                    <th className="py-3 px-4 text-left">Reason</th>
                                    <th className="py-3 px-4 text-left">Contact</th>
                                    <th className="py-3 px-4 text-center">Status</th>
                                    <th className="py-3 px-4 text-center">Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {myRequests.map((req, index) => (
                                    <tr
                                        key={req._id}
                                        className="hover:bg-base-200 transition border-b border-base-300"
                                    >
                                        <td className="py-3 px-4">{index + 1}</td>

                                        <td className="py-3 px-4 flex items-center gap-3">
                                            {req.userPhoto ? (
                                                <img
                                                    src={req.userPhoto}
                                                    alt=""
                                                    className="w-10 h-10 rounded-full object-cover border border-base-300 dark:border-base-600"
                                                />
                                            ) : (
                                                <div className="w-10 h-10 bg-base-200 dark:bg-base-600 rounded-full flex items-center justify-center text-base-content/50 dark:text-base-content/50 font-medium">
                                                    {req.userName?.charAt(0)}
                                                </div>
                                            )}
                                            <div>
                                                <p className="font-medium text-base-content">{req.userName}</p>
                                                <p className="text-xs text-base-content/50 dark:text-base-content/50">{req.userEmail}</p>
                                            </div>
                                        </td>

                                        <td className="py-3 px-4">{req.location}</td>
                                        <td className="py-3 px-4 max-w-[250px] truncate">{req.needFood}</td>
                                        <td className="py-3 px-4">{req.contact}</td>

                                        <td className="py-3 px-4 text-center">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-semibold 
                                                ${req.status === 'accepted'
                                                        ? 'bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-300'
                                                        : req.status === 'rejected'
                                                            ? 'bg-red-100 text-red-700 dark:bg-red-800 dark:text-red-300'
                                                            : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-800 dark:text-yellow-300'
                                                    }`}
                                            >
                                                {req.status || 'pending'}
                                            </span>
                                        </td>

                                        <td className="py-3 px-4 text-center">
                                            <button
                                                onClick={() => handleRemoveRequest(req._id)}
                                                className="px-4 py-1.5 text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-orange-600 rounded-md hover:from-orange-600 hover:to-orange-700 transition"
                                            >
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <div className="flex justify-center mt-10 mb-10">
                <Link
                    to='/'
                    className="btn bg-gradient-to-r from-orange-500 to-orange-600 border-0 text-white hover:rounded-2xl font-bold px-8"
                >
                    Back To Home
                </Link>
            </div>
        </div>
    );
};

export default MyFoodRequest;
