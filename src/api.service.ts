import type { Employee, EmployeeResponse, NewEmployee } from './employee';

const URL = 'https://retoolapi.dev/G5SdZG/employeeData';

const fetchEmployees = async (): Promise<Employee[]> => {
	const response = await fetch(URL);
	if (!response.ok) {
		throw new Error('Failed to fetch employees');
	}
	const data: EmployeeResponse[] = await response.json();

	return data.map((item) => ({
		...item,
		joinDate: new Date(item.joinDate),
	}));
};

const removeEmployee = async (id: number): Promise<void> => {
	const response = await fetch(`${URL}/${id}`, { method: 'DELETE' });
	if (!response.ok) {
		throw new Error('Failed to delete employee');
	}
};

const addEmployee = async (employee: NewEmployee): Promise<Employee> => {
	const response = await fetch(URL, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(employee),
	});
	if (!response.ok) {
		throw new Error('Failed to add employee');
	}
	const data = await response.json();
	return {
		...data,
		joinDate: new Date(data.joinDate),
	};
};

export { fetchEmployees, removeEmployee, addEmployee };
