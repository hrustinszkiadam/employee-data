import type { NewEmployee } from './employee';
import { addEmployeeToTable, loadEmployees } from './table.service';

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
		addEmployeeForm.reset();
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
		joinDate: new Date(joinDateInput.value),
		jobTitle: jobTitle.value || undefined,
	};

	if (data.joinDate > new Date()) {
		alert('Join date cannot be in the future.');
		joinDateInput.value = '';
		joinDateInput.focus();
		return;
	}
	const success = await addEmployeeToTable(data);

	if (!success) {
		alert('Failed to add employee. Please try again.');
		return;
	}

	addEmployeeForm.reset();
	addEmployeeForm.classList.add('d-none');
	addEmployeeBtn.style.display = 'inline-block';
});
