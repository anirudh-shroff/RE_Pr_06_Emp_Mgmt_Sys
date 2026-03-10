const DisplayTable = ({ employees, deleteEmployee, updateEmployee }) => {
    const formatPhoneNo = num => num.replace(/(\d{5})(?=\d)/g, '$1 ');

    return (
        <>
            <p className="text-center mb-8 mt-4 text-2xl font-medium dark:text-gray-300">Employee List</p>
            {employees.length > 0 ? (
                <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">Employee Name</th>
                                <th scope="col" className="px-6 py-3">Gender</th>
                                <th scope="col" className="px-6 py-3">Phone</th>
                                <th scope="col" className="px-6 py-3">Email</th>
                                <th scope="col" className="px-6 py-3">Department</th>
                                <th scope="col" className="px-6 py-3">Salary</th>
                                <th scope="col" className="px-6 py-3">Skills</th>
                                <th scope="col" className="px-6 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.map(emp => (
                                <tr key={emp.id} className="table-row text-zinc-700 dark:text-gray-300">
                                    <td className="px-6 py-4 font-medium text-gray-800 dark:text-gray-200 capitalize">
                                        {emp.name}
                                    </td>
                                    <td className="px-6 py-4 capitalize">{emp.gender}</td>
                                    <td className="px-6 py-4">{formatPhoneNo(emp.phone)}</td>
                                    <td className="px-6 py-4">{emp.email}</td>
                                    <td className="px-6 py-4">{emp.department}</td>
                                    <td className="px-6 py-4">₹ {Number(emp.salary).toLocaleString('en-IN')}</td>
                                    <td className="px-6 py-4">
                                        {emp.skills.map(s => (
                                            <p key={s}>{s}</p>
                                        ))}
                                    </td>
                                    <td className="px-6 py-4 flex flex-col md:flex-row gap-4">
                                        <button
                                            onClick={() => updateEmployee(emp.id)}
                                            className="font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => deleteEmployee(emp.id)}
                                            className="font-medium text-red-600 dark:text-red-500 hover:underline cursor-pointer"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="w-full h-[300px] rounded-md bg-gray-50 dark:bg-gray-600 dark:text-gray-300 flex justify-center items-center font-medium text-2xl">
                    No employees found
                </div>
            )}
        </>
    );
};

export default DisplayTable;