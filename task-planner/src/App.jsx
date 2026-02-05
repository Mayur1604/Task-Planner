import { useState } from 'react'

import './App.css'
import OrganiserForm from './pages/OrganizerForm';
import EmployeeForm from './pages/EmployeeForm';
import CollectorForm from './pages/CollectorForm';

function App() {
  const role = "ORGANISER";
  // const role = "EMPLOYEE";
  // const role = "COLLECTOR";

  return (
    <>
    {role === "ORGANISER" && <OrganiserForm />}
      {role === "EMPLOYEE" && <EmployeeForm />}
      {role === "COLLECTOR" && <CollectorForm />}
    </>
  )
}

export default App
