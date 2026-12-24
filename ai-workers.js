const departments = [
  "Marketing",
  "Sales",
  "Research",
  "Strategy",
  "Content",
  "Social Media",
  "Customer Support",
  "Finance",
  "Projects",
  "Automation",
  "Data",
  "Development",
  "SEO",
  "Market Research",
  "Operations"
];

function getEmployees() {
  return departments.map((department, index) => ({
    id: index + 1,
    name: `AI Employee ${index + 1}`,
    department,
    status: "active",
    assignedTasks: []
  }));
}

module.exports = { getEmployees };
