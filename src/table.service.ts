import { addEmployee, fetchEmployees, removeEmployee } from './api.service';
import type { Employee, NewEmployee } from './employee';

export const loadEmployees = async (): Promise<void> => {
	const employees: Employee[] = await fetchEmployees();
	const tableBody = document.getElementById(
		'employee-table-body'
	) as HTMLTableSectionElement;

	while (tableBody.firstChild) {
		tableBody.removeChild(tableBody.firstChild);
	}
	employees.forEach((employee) => {
		const row = generateTableRow(employee);
		tableBody.appendChild(row);
	});
};

export const addEmployeeToTable = async (
	employee: NewEmployee
): Promise<boolean> => {
	const tableBody = document.getElementById(
		'employee-table-body'
	) as HTMLTableSectionElement;

	const row = generateTableRow({
		id: Number.MAX_SAFE_INTEGER,
		...employee,
	});
	tableBody.appendChild(row);

	try {
		const data = await addEmployee(employee);
		row.querySelector('.employee-id')!.textContent = data.id.toString();
	} catch (error) {
		console.error('Error adding employee:', error);
		tableBody.removeChild(row);
		return false;
	}

	return true;
};

const generateTableRow = (employee: Employee): HTMLTableRowElement => {
	const template = document.getElementById(
		'employee-row-template'
	) as HTMLTemplateElement;
	const clone = template.content.cloneNode(true) as DocumentFragment;

	const row = clone.querySelector('tr') as HTMLTableRowElement;
	row.querySelector('.employee-id')!.textContent = employee.id.toString();
	row.querySelector('.employee-name')!.textContent = employee.employeeName;
	row.querySelector('.employee-join-date')!.textContent =
		employee.joinDate.toLocaleDateString('hu-HU');
	const jobTitleCell = row.querySelector(
		'.employee-job-title'
	) as HTMLTableCellElement;
	jobTitleCell.textContent = employee.jobTitle || 'N/A';
	jobTitleCell.style.backgroundColor = employee.jobTitle ? '' : '#ff8c695a';

	const deleteButton = row.querySelector(
		'.employee-delete-btn button'
	) as HTMLButtonElement;
	deleteButton.addEventListener('click', async () => {
		row.style.display = 'none';
		try {
			await removeEmployee(employee.id);
		} catch (error) {
			console.error('Error deleting employee:', error);
			row.style.display = 'block';
		}
	});

	return row;
};
