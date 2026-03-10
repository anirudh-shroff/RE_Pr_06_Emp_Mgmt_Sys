import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const Form = ({ setEmployees, editEmployee, setUpdatedEmployee, cancelUpdate }) => {
    const formReset = {
        name: '',
        email: '',
        phone: '',
        department: '',
        salary: '',
        skills: [],
        gender: ''
    };

    const [formData, setformData] = useState(formReset);

    useEffect(() => {
        editEmployee ? setformData(editEmployee) : setformData(formReset);
    }, [editEmployee]);

    const [errors, setErrors] = useState({});

    const handleChange = e => {
        const { name, value, type, checked } = e.target;
        if (type === 'checkbox') {
            setformData(prev => ({
                ...prev,
                skills: checked ? [...prev.skills, value] : prev.skills.filter(skill => skill !== value)
            }));
            if (checked) {
                setErrors({ ...errors, skillsError: '' });
            }
            return;
        }
        setErrors({ ...errors, [name + 'Error']: '' });
        setformData({ ...formData, [name]: value });
    };

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const handleErrors = () => {
        const { name, email, phone, department, salary, gender, skills } = formData;
        const errorList = {};
        if (!name.trim()) errorList.nameError = 'Please enter a valid name';
        if (!email.trim() || !emailRegex.test(email)) errorList.emailError = 'Please enter a valid email';
        if (!phone || phone.length < 10 || phone.length > 10)
            errorList.phoneError = 'Please enter a valid phone number';
        if (!department) errorList.departmentError = 'Please select a department';
        if (!salary) errorList.salaryError = 'Please enter a salary';
        if (!gender) errorList.genderError = 'Please select a gender';
        if (skills.length < 1) errorList.skillsError = 'Please select atleast one skill';
        if (Object.keys(errorList).length === 0) return true;
        setErrors(errorList);
        return false;
    };

    const handleSubmit = e => {
        e.preventDefault();
        if (handleErrors()) {
            if (editEmployee) {
                setUpdatedEmployee(formData);
            } else {
                setEmployees(prev => [...prev, { ...formData, id: Date.now() }]);
                toast.success('Employee added successfully');
            }
            setformData(formReset);
        }
    };

    return (
        <form className="max-w-full mx-auto mt-8 px-2 overflow-hidden" noValidate onSubmit={handleSubmit}>
            <h2 className="mt-4 mb-8 text-center font-semibold text-md md:text-xl text-gray-700 dark:text-gray-200">
                Enter New Employee's Details
            </h2>

            <div className="flex flex-col md:flex-row flex-wrap gap-4 justify-center overflow-hidden">

                <div className="mb-5 w-full md:w-5/12 min-w-0">
                    <label htmlFor="name" className="label-custom">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        className={`${errors.nameError ? 'input-error' : ''} input-custom`}
                        placeholder="John Wick"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    <p className="error-text min-h-[1.25rem]">{errors.nameError || ''}</p>
                </div>

                <div className="mb-5 w-full md:w-5/12 min-w-0">
                    <label htmlFor="email" className="label-custom">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="johnwick@company.com"
                        className={`${errors.emailError ? 'input-error' : ''} input-custom`}
                        value={formData.email}
                        onChange={handleChange}
                    />
                    <p className="error-text min-h-[1.25rem]">{errors.emailError || ''}</p>
                </div>

                <div className="mb-5 w-full md:w-5/12 min-w-0">
                    <label htmlFor="salary" className="label-custom">Salary</label>
                    <input
                        type="number"
                        id="salary"
                        name="salary"
                        placeholder="1000000"
                        className={`${errors.salaryError ? 'input-error' : ''} input-custom`}
                        value={formData.salary}
                        onChange={handleChange}
                    />
                    <p className="error-text min-h-[1.25rem]">{errors.salaryError || ''}</p>
                </div>

                <div className="mb-5 w-full md:w-5/12 min-w-0">
                    <label htmlFor="department" className="label-custom">Department</label>
                    <select
                        id="department"
                        name="department"
                        className={`${errors.departmentError ? 'input-error' : ''} input-custom`}
                        value={formData.department}
                        onChange={handleChange}
                    >
                        <option value="">Choose a Department</option>
                        <option value="Finance">Finance</option>
                        <option value="IT">IT</option>
                        <option value="Legal">Legal</option>
                        <option value="Marketing">Marketing</option>
                        <option value="HR">HR</option>
                    </select>
                    <p className="error-text min-h-[1.25rem]">{errors.departmentError || ''}</p>
                </div>

                <div className="mb-5 w-full md:w-5/12 min-w-0">
                    <label htmlFor="phone" className="label-custom">Contact Number</label>
                    <input
                        type="number"
                        id="phone"
                        name="phone"
                        placeholder="9876543210"
                        className={`${errors.phoneError ? 'input-error' : ''} input-custom`}
                        value={formData.phone}
                        onChange={handleChange}
                    />
                    <p className="error-text min-h-[1.25rem]">{errors.phoneError || ''}</p>
                </div>

                <div className="mb-5 w-full md:w-5/12 min-w-0 flex flex-col sm:flex-row gap-6 sm:gap-0 sm:justify-around">

                    <div className="w-full sm:w-fit">
                        <p className="mb-3 text-sm font-medium text-gray-900 dark:text-gray-300">
                            Select Gender
                        </p>
                        <div className="flex items-center mb-4">
                            <input
                                id="default-radio-1"
                                type="radio"
                                value="male"
                                name="gender"
                                className="radio-custom"
                                checked={formData.gender === 'male'}
                                onChange={handleChange}
                            />
                            <label htmlFor="default-radio-1"
                                className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                                Male
                            </label>
                        </div>
                        <div className="flex items-center mb-2">
                            <input
                                id="default-radio-2"
                                type="radio"
                                value="female"
                                name="gender"
                                className="radio-custom"
                                checked={formData.gender === 'female'}
                                onChange={handleChange}
                            />
                            <label htmlFor="default-radio-2"
                                className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                                Female
                            </label>
                        </div>
                        <p className="error-text min-h-[1.25rem]">{errors.genderError || ''}</p>
                    </div>

                    <div className="w-full sm:w-fit">
                        <p className="mb-3 text-sm font-medium text-gray-900 dark:text-gray-300">
                            Select Skills (atleast one)
                        </p>
                        {[
                            { id: 'checkbox-1', value: 'Soft Skills', label: 'Soft Skills' },
                            { id: 'checkbox-2', value: 'Technical Skills', label: 'Technical Skills' },
                            { id: 'checkbox-3', value: 'Leadership Skills', label: 'Leadership Skills' },
                            { id: 'checkbox-4', value: 'Time Mgmt.', label: 'Time Mgmt.' },
                        ].map(skill => (
                            <div key={skill.id} className="flex items-center mb-1">
                                <input
                                    id={skill.id}
                                    type="checkbox"
                                    value={skill.value}
                                    className="checkbox-custom"
                                    name="skills"
                                    onChange={handleChange}
                                    checked={formData.skills.includes(skill.value)}
                                />
                                <label htmlFor={skill.id}
                                    className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                                    {skill.label}
                                </label>
                            </div>
                        ))}
                        <p className="error-text min-h-[1.25rem]">{errors.skillsError || ''}</p>
                    </div>
                </div>
            </div>

            <button
                type="submit"
                className="cursor-pointer mx-auto mt-4 w-full sm:w-1/3 md:w-1/6 block text-white bg-blue-700 hover:bg-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700"
            >
                {editEmployee ? 'Update' : 'Submit'}
            </button>

            {editEmployee && (
                <button
                    className="cursor-pointer mx-auto mt-4 w-full sm:w-1/3 md:w-1/6 block text-white bg-orange-500 hover:bg-orange-600 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-orange-800 dark:hover:bg-orange-900"
                    onClick={cancelUpdate}
                >
                    Cancel Update
                </button>
            )}
        </form>
    );
};

export default Form;