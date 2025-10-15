import React, { useState } from "react";

const Hoook = () => {
   const[emp,setEmp] = useState([{"eid":6620,"ename":"sooraj","esal":1000},
        {"eid":6621,"ename":"lokesha","esal":2000},
        {"eid":6622,"ename":"dherru","esal":1000},
        {"eid":6623,"ename":"gango","esal":3000},
        {"eid":6624,"ename":"lokesh","esal":1500}]);

  const [eid, setEid] = useState("");
  const [ename, setEname] = useState("");
  const [esal, setEsal] = useState("");
  const [deleteId, setDeleteId] = useState("");

  const addEmployee = () => {
    if (eid && ename && esal) {
      setEmp([...emp, { eid: Number(eid), ename, esal: Number(esal) }]);
      setEid("");
      setEname("");
      setEsal("");
    }
  };

  const deleteEmployee = () => {
    setEmp(emp.filter((e) => e.eid !== Number(deleteId)));
    setDeleteId("");
  };

  return (
    <div>

      <table border={1} cellPadding={10} cellSpacing={10}>
        <thead>
          <tr>
            <th>EID</th>
            <th>Ename</th>
            <th>Esal</th>
          </tr>
        </thead>
        <tbody>
          {emp.map((e, i) => (
            <tr key={i}>
              <td>{e.eid}</td>
              <td>{e.ename}</td>
              <td>{e.esal}</td>
            </tr>
          ))}
        </tbody>
      </table>

      
      <input type="number" placeholder="EID" value={eid} onChange={(e) => setEid(e.target.value)} />
      <input type="text" placeholder="Name" value={ename} onChange={(e) => setEname(e.target.value)} />
      <input type="number" placeholder="Salary" value={esal} onChange={(e) => setEsal(e.target.value)} />
      <button onClick={addEmployee}>Add Employee</button><br />

      
      <input type="number" placeholder="Enter EID" value={deleteId} onChange={(e) => setDeleteId(e.target.value)} />
      <button onClick={deleteEmployee}>Delete Employee</button>
    </div>
  );
};

export default Hoook;