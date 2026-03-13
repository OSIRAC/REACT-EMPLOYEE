
import type { Employee } from '../types';

type Props = {
  employee: Employee;
  onEditClick: (e: Employee) => void;
  onDeleteClick: (e: Employee) => void;
  isSelected: boolean;
  onToggleSelect: (id: number) => void;
}

function EmployeeItem({ employee, onEditClick, onDeleteClick, isSelected, onToggleSelect}: Props) {

  function handleEditClick() {
      onEditClick(employee);
  }

  function handleDeleteClick() {
      onDeleteClick(employee);
  }

  return (

    <tr>
      <td>
        <span className="custom-checkbox">
          <input 
            type="checkbox" 
            id={`checkbox-${employee.id}`} 
            checked={isSelected}
            onChange={() => onToggleSelect(employee.id)}
          />
          <label htmlFor={`checkbox-${employee.id}`}></label>
        </span>
      </td>
      <td>{employee.name}</td>
      <td>{employee.email}</td>
      <td>{employee.address}</td>
      <td>{employee.phone}</td>
      <td>{employee.gender}</td>
      <td>{employee.department}</td>
      <td>
        <a onClick={handleEditClick} className="edit"><i className="material-icons" data-toggle="tooltip" title="Edit">&#xE254;</i></a>
        <a onClick={handleDeleteClick} className="delete"><i className="material-icons" data-toggle="tooltip" title="Delete">&#xE872;</i></a>
      </td>
    </tr>
  )

}

export default EmployeeItem;