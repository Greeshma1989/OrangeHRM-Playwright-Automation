interface Employee {
    firstname: string;
    lastname: string;
    employeeID: string;
    department: string;
    salary: number;
    isActive: boolean;
}

const employee: Employee ={
    firstname:"Ananya",
    lastname: "Sharma",
    employeeID: "EMP003",
    department: "HR",
    salary: 45000,
    isActive: true

    
};

console.log(employee);
console.log(employee.firstname);
console.log(employee.department);