import { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import Swal from 'sweetalert2';
import Form from './components/Form';
import DisplayTable from './components/DisplayTable';
import SearchForm from './components/SearchForm';

const App = () => {
    const [employees, setEmployees] = useState(() => {
        try {
            const data = localStorage.getItem('employees');
            return data ? JSON.parse(data) : [];
        } catch {
            return [];
        }
    });
    const [editEmployee, setEditEmployee] = useState(null);
    const [query, setQuery] = useState('');
    const [dept, setDept] = useState('0');
    const [salarySort, setSalarySort] = useState('none');

    useEffect(() => {
        localStorage.setItem('employees', JSON.stringify(employees));
    }, [employees]);

    const updateEmployee = id => {
        setEditEmployee(employees.find(emp => emp.id === id));
    };

    const deleteEmployee = id => {
        Swal.fire({
            title: 'Do You Want To Proceed?',
            showCancelButton: true,
            confirmButtonText: 'Yes, Delete'
        }).then(result => {
            if (result.isConfirmed) {
                setEmployees(employees.filter(e => e.id !== id));
                toast.success('Deleted successfully.');
            }
        });
    };

    const setUpdatedEmployee = data => {
        setEmployees(employees.map(emp => (emp.id === data.id ? data : emp)));
        setEditEmployee(false);
        toast.success('List Updated successfully.');
    };

    const cancelUpdate = () => setEditEmployee(null);

    const filteredEmployees = [...employees]
        .filter(emp => {
            const queryMatch = emp.name.toLowerCase().includes(query.toLowerCase());
            const deptMatch = dept === '0' || emp.department === dept;
            return queryMatch && deptMatch;
        })
        .sort((a, b) => {
            if (salarySort === 'none') return 0;
            return salarySort === 'asc' ? a.salary - b.salary : b.salary - a.salary;
        });

    return (
        <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-4 md:p-8">
            <header className="mb-8 text-center">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                    Employee Management System (EMS)
                </h1>
                <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                    Manage your organisation's employees according to their roles, skils, and data
                </p>
            </header>

            <section className="mb-8">
                <Form
                    setEmployees={setEmployees}
                    editEmployee={editEmployee}
                    setUpdatedEmployee={setUpdatedEmployee}
                    cancelUpdate={cancelUpdate}
                />
            </section>

            <section className="mb-8">
                <SearchForm setQuery={setQuery} setDept={setDept} sortBySalary={setSalarySort} />
            </section>

            <section className="overflow-x-auto">
                <DisplayTable
                    employees={filteredEmployees}
                    deleteEmployee={deleteEmployee}
                    updateEmployee={updateEmployee}
                    setQuery={setQuery}
                />
            </section>

            <ToastContainer autoClose={3000} />

            <footer className="mt-12 text-center text-gray-500 dark:text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} Company Pvt. Ltd. All rights reserved.
            </footer>
        </div>
    );
};

export default App;