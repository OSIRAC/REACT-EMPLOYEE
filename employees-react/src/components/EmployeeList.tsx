import EmployeeItem from './EmployeeItem'
import type { Employee } from '../types';
import type { Dispatch, SetStateAction, ChangeEvent } from 'react';

type Props = {
  employees: Employee[];
  onEditClick: (e: Employee) => void;
  onDeleteClick: (e: Employee) => void;
  selectedEmployees: number[];
  setSelectedEmployees: Dispatch<SetStateAction<number[]>>;
}

function EmployeeList({ employees , onEditClick, onDeleteClick, selectedEmployees, setSelectedEmployees}: Props) {


    function toggleSelectAll(e: ChangeEvent<HTMLInputElement>)
  {
      if(e.target.checked){
          setSelectedEmployees(employees.map(emp => emp.id));
      }
      else{
          setSelectedEmployees([]);
      }

  }

    function toggleSelectEmployee(employeeId: number)
    {
      setSelectedEmployees(prevSelected => prevSelected.includes(employeeId) ? prevSelected.filter(id => id !== employeeId) : [...prevSelected, employeeId]);
    }


  return (
    <table className="table table-striped table-hover">
      <thead>
        <tr>
          <th>
            <span className="custom-checkbox">
              <input type="checkbox" id="selectAll" checked={employees.length > 0 && selectedEmployees.length === employees.length} onChange={toggleSelectAll}/>
              <label htmlFor="selectAll"></label>
            </span>
          </th>
          <th>Name</th>
          <th>Email</th>
          <th>Address</th>
          <th>Phone</th>
          <th>Gender</th>
          <th>Department</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {
          employees.map(employee => (
            <EmployeeItem
              employee={employee}
              key={employee.id}
              onEditClick={onEditClick}
              onDeleteClick={onDeleteClick}
              onToggleSelect={toggleSelectEmployee}
              isSelected={selectedEmployees.includes(employee.id)}
            />
          ))
        }
      </tbody>
    </table>
  )

}

export default EmployeeList;