import { useEffect, useState } from 'react';
import type { Employee, EmployeeForm } from '../types';

type Props = {
  isOpen: boolean;
  employee?: Employee | null;
  onClose: () => void;
  onSubmit: (data: EmployeeForm) => void;
  mode?: 'add' | 'edit';
}

function EmployeeModal({isOpen, employee, onClose, onSubmit, mode = "add"}: Props){

    const [formData, setformData] = useState<EmployeeForm>({
        name: '',
        email: '',
        address: '',
        phone: '',
        gender: '',
        department:''
      })

     function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>)
    {
        const {name,value} = e.target;
        setformData(prevState => ({
            ...prevState,
            [name] : value
        }))
    }

    useEffect(()=>{
      if(employee && mode === "edit"){
        setformData({
          name: employee.name,
          email: employee.email,
          address: employee.address,
          phone: employee.phone,
          gender: employee.gender,
          department: employee.department,
        })
      }
    },[employee, mode])

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        onSubmit(formData);
        handleClose();
    }

    function handleClose()
    {
        onClose();
        setformData({
            name: '',
            email: '',
            address: '',
            phone: '',
            gender:'',
            department:''
        })
    }

    if (!isOpen) return null;

    return (
    <>
      <div id="addEmployeeModal" className="modal fade show">
        <div className="modal-dialog">
          <div className="modal-content">

            <form onSubmit={handleSubmit}>
              <div className="modal-header">
                <h4 className="modal-title">{mode === "add" ? "Add Employee" : "Edit Employee"}</h4>

                <button
                  onClick={handleClose}
                  type="button"
                  className="close"
                  data-dismiss="modal"
                  aria-hidden="true"
                >
                  &times;
                </button>
              </div>

              <div className="modal-body">
                <div className="form-group">
                  <label>Name</label>
                  <input type="text" className="form-control" name='name' value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" className="form-control" required name='email' value={formData.email} onChange={handleChange}/>
                </div>
                <div className="form-group">
                  <label>Address</label>
                  <textarea className="form-control" required name='address' value={formData.address} onChange={handleChange}></textarea>
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input type="text" className="form-control" required name='phone' value={formData.phone} onChange={handleChange}/>
                </div>
                <div className="form-group">
                    <label>Gender</label>
                    <div>
                      <label>
                        <input type="radio" name='gender' value="Male" onChange={handleChange} checked={formData.gender === 'Male'}/>
                        Male
                      </label>
                      <label>
                        <input type="radio" name='gender' value="Female" onChange={handleChange} checked={formData.gender === 'Female'}/>
                        Female
                      </label>
                    </div>
                </div>
                <div className="form-group">
                    <label>Department</label>
                    <div>
                      <select name='department' value={formData.department} onChange={handleChange}>
                        <option value="" disabled>Select Department</option>
                        <option value="Finance">Finance</option>
                        <option value="HR">HR</option>
                        <option value="Development">Development</option>
                    </select>
                    </div>      
                </div>
              </div>
              <div className="modal-footer">
                        <button type="button" className="btn btn-default" onClick={handleClose}>Cancel</button>
                        <button type="submit" className="btn btn-success" >{mode === "add" ? "Add" : "Save Changes"}</button>
                    </div>
            </form>

          </div>
        </div>
      </div>

      <div className="modal-backgrop fade show">
      </div>
    </>
  );
}

export default EmployeeModal;