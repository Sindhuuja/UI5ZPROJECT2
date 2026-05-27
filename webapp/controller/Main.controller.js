sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";
 
    return Controller.extend("tablecontrol.controller.View1", {
        onInit() {
var oData = {
  Employees: [
    { name: "Sravani", role: "Developer", salary: 50000, Department: "IT", Age: 25 },
    { name: "Ravi", role: "Tester", salary: 40000, Department: "QA", Age: 27 },
    { name: "Kiran", role: "Developer", salary: 52000, Department: "IT", Age: 26 },
    { name: "Anita", role: "HR", salary: 35000, Department: "Human Resources", Age: 30 },
    { name: "Manoj", role: "Manager", salary: 70000, Department: "Operations", Age: 38 },
    { name: "Rahul", role: "Developer", salary: 48000, Department: "IT", Age: 24 },
    { name: "Priya", role: "Tester", salary: 42000, Department: "QA", Age: 26 },
    { name: "Sneha", role: "HR", salary: 36000, Department: "Human Resources", Age: 29 },
    { name: "Arjun", role: "Developer", salary: 55000, Department: "IT", Age: 28 },
    { name: "Divya", role: "Tester", salary: 41000, Department: "QA", Age: 25 },
    { name: "Vikram", role: "Manager", salary: 75000, Department: "Operations", Age: 40 },
    { name: "Pooja", role: "Developer", salary: 53000, Department: "IT", Age: 27 },
    { name: "Karthik", role: "Tester", salary: 39000, Department: "QA", Age: 26 },
    { name: "Meena", role: "HR", salary: 37000, Department: "Human Resources", Age: 31 },
    { name: "Rakesh", role: "Developer", salary: 56000, Department: "IT", Age: 29 },
    { name: "Nisha", role: "Tester", salary: 43000, Department: "QA", Age: 28 },
    { name: "Ajay", role: "Manager", salary: 72000, Department: "Operations", Age: 39 },
    { name: "Lakshmi", role: "HR", salary: 38000, Department: "Human Resources", Age: 32 },
    { name: "Varun", role: "Developer", salary: 51000, Department: "IT", Age: 26 },
    { name: "Keerthi", role: "Tester", salary: 40000, Department: "QA", Age: 25 }
  ]
};
 
var oModel = new sap.ui.model.json.JSONModel(oData);
this.getView().setModel(oModel);
        }
    });
});