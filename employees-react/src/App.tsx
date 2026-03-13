import { useEffect, useMemo, useState } from 'react';

import EmployeeList from './components/EmployeeList'
import Header from './components/Header'
import EmployeeModal from './components/EmployeeModal';
import Pagination from './components/Pagination';
import type { Employee, EmployeeForm } from './types';

function App() {

  const [employees, setEmployees] = useState<Employee[]>(() => {
      const savedEmployees = localStorage.getItem("employees");
      return savedEmployees ? (JSON.parse(savedEmployees) as Employee[]) : [];
  });

  const [isAddModalOpen, setisAddModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setisEditModalOpen] = useState<boolean>(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [selectedEmployees, setSelectedEmployees] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 3;

  const currentEmployees = useMemo(() => {
      const indexOfLastEmployee = currentPage * itemsPerPage;
      const indexOfFirstEmployee = indexOfLastEmployee - itemsPerPage;
      return employees.slice(indexOfFirstEmployee, indexOfLastEmployee);
  },[employees, currentPage])

  useEffect(() => {
      localStorage.setItem("employees",JSON.stringify(employees));
  },[employees])

  function addEmployee(newEmployee: EmployeeForm)
  {
     setEmployees(prevEmployess=>[
        ...prevEmployess,
        {
          ...newEmployee,
          id : Math.max(...prevEmployess.map(emp => emp.id) , 0) + 1
        }
     ])
  }
  

  function editEmployee(updatedEmployee: Employee)
  {
      setEmployees(prevEmployees => 
            prevEmployees.map(emp =>
                emp.id === updatedEmployee.id ? updatedEmployee : emp
            )
      )
  }

  function editClick(employee: Employee)
  {
      setisEditModalOpen(true);
      setSelectedEmployee(employee);
  }

  function deleteClick(employee: Employee)
  {
      const confirmed = window.confirm("Are you sure you want to delete this employee")

      if(confirmed)
      {
          setEmployees(prevEmployees => prevEmployees.filter(emp => emp.id !== employee.id));
          setSelectedEmployees([]);
      }
  }

  function deleteSelectedEmployees()
  {
      const confirmed = window.confirm("Are you sure you want to delete this employees")

      if(confirmed)
      {
          setEmployees(prevEmployees => prevEmployees.filter(emp => !selectedEmployees.includes(emp.id)));
          setSelectedEmployees([]);
      }
      
  }

  function handlePageChange(pageNumber: number)
  {
    setCurrentPage(pageNumber)
  }

  return (

    <div className="container">
      <div className="table-wrapper">
        <Header onOpenAddModel={() => setisAddModalOpen(true)} onDeleteSelected={deleteSelectedEmployees}/>
        <EmployeeList employees={currentEmployees} onEditClick={editClick} onDeleteClick={deleteClick} selectedEmployees = {selectedEmployees} setSelectedEmployees={setSelectedEmployees}/>

        <EmployeeModal 
          mode="add"
          isOpen={isAddModalOpen} 
          onClose={() => setisAddModalOpen(false)} 
          onSubmit={addEmployee}
          />

        <EmployeeModal
            mode="edit"
            isOpen={isEditModalOpen}
            employee={selectedEmployee}
            onClose={() => {
              setisEditModalOpen(false);
              setSelectedEmployee(null);
            }}
            onSubmit={(formData) => {
              if (!selectedEmployee) return;
              editEmployee({ ...formData, id: selectedEmployee.id });
            }}
        />
          <div className="clearfix">
            <div className="hint-text">Showing <b>{currentEmployees.length}</b> out of <b>{employees.length}</b> entries</div>
              <Pagination
                currentPage={currentPage}
                totalPages={Math.ceil(employees.length / itemsPerPage)}
                onPageChange={handlePageChange}
              />
          </div>
      </div>
    </div>
  )

}

export default App;