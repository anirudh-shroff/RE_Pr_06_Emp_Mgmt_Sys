const SearchForm = ({ setQuery, setDept, sortBySalary }) => {
    return (
        <form
            className="mx-1 mt-8 flex flex-col md:flex-row justify-between gap-4 w-full overflow-hidden"
            onSubmit={e => e.preventDefault()}
        >
            <div className="mb-5 w-full md:w-4/12 min-w-0">
                <label htmlFor="search" className="label-custom">
                    Search
                </label>
                <input
                    type="text"
                    id="search"
                    name="search"
                    className="input-custom"
                    placeholder="Enter a name to search"
                    onChange={e => {
                        e.preventDefault();
                        setQuery(e.target.value);
                    }}
                />
            </div>

            <div className="mb-5 w-full md:w-4/12 min-w-0">
                <label htmlFor="filter" className="label-custom">
                    Arrange by Department
                </label>
                <select
                    name="filter"
                    id="filter"
                    className="input-custom"
                    onChange={e => setDept(e.target.value)}
                >
                    <option value="0">All</option>
                    <option value="Finance">Finance</option>
                    <option value="IT">IT</option>
                    <option value="Legal">Legal</option>
                    <option value="Marketing">Marketing</option>
                    <option value="HR">HR</option>
                </select>
            </div>

            <div className="mb-5 w-full md:w-3/12 min-w-0">
                <label className="label-custom">
                    Arrange by Salary
                </label>
                <div className="flex flex-row items-center gap-2">
                    <button
                        className="p-2 text-blue-600 dark:text-blue-500 cursor-pointer hover:underline font-medium"
                        onClick={() => sortBySalary('asc')}
                        type="button"
                    >
                        Ascending
                        <i className="ri-arrow-down-long-line ml-1"></i>
                    </button>
                    <button
                        className="p-2 text-blue-600 dark:text-blue-500 cursor-pointer hover:underline font-medium"
                        onClick={() => sortBySalary('desc')}
                        type="button"
                    >
                        Descending
                        <i className="ri-arrow-up-long-line ml-1"></i>
                    </button>
                </div>
            </div>
        </form>
    );
};

export default SearchForm;