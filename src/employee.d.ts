export type Employee = {
	id: number;
	employeeName: string;
	joinDate: Date;
	jobTitle?: string;
};

export type EmployeeResponse = Omit<Employee, 'joinDate'> & {
	joinDate: string;
};

export type NewEmployee = Omit<Employee, 'id'>;
