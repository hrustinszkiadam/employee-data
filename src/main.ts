import { addEmployee } from './api.service';
import type { NewEmployee } from './employee';
import { loadEmployees } from './table.service';

loadEmployees();

const addEmployeeBtn = document.getElementById(
	'add-employee-btn'
) as HTMLButtonElement;
const addEmployeeForm = document.getElementById(
	'add-employee-form'
) as HTMLFormElement;

addEmployeeBtn.addEventListener('click', () => {
	addEmployeeBtn.style.display = 'none';
	addEmployeeForm.classList.remove('d-none');
});

addEmployeeForm
	.querySelector('#cancel-btn')!
	.addEventListener('click', (event) => {
		event.preventDefault();
		addEmployeeForm.classList.add('d-none');
		addEmployeeBtn.style.display = 'inline-block';
	});

addEmployeeForm.addEventListener('submit', async (event) => {
	event.preventDefault();
	const employeeName = addEmployeeForm.querySelector(
		'#employee-name'
	) as HTMLInputElement;
	const joinDateInput = addEmployeeForm.querySelector(
		'#employee-join-date'
	) as HTMLInputElement;
	const jobTitle = addEmployeeForm.querySelector(
		'#employee-job-title'
	) as HTMLInputElement;

	const data: NewEmployee = {
		employeeName: employeeName.value,
		joinDate: joinDateInput.valueAsDate!,
		jobTitle: jobTitle.value || undefined,
	};

	try {
		await addEmployee(data);
		addEmployeeForm.reset();
		await loadEmployees();
	} catch (error) {
		console.error('Error adding employee:', error);
	}
	addEmployeeForm.classList.add('d-none');
	addEmployeeBtn.style.display = 'inline-block';
});
