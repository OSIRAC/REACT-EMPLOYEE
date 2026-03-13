export interface Employee {
  id: number;
  name: string;
  email: string;
  address: string;
  phone: string;
  gender: string;
  department: string;
}

export type EmployeeForm = Omit<Employee, 'id'>;
