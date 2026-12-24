const employees = [
  "Marketing Manager",
  "Sales Manager",
  "Research Analyst",
  "Business Strategist",
  "Content Creator",
  "Social Media Manager",
  "Customer Support",
  "Financial Analyst",
  "Project Manager",
  "Automation Engineer",
  "Data Analyst",
  "Product Developer",
  "SEO Specialist",
  "Market Researcher",
  "Operations Manager"
];

function getEmployees() {
  return employees.map((name, index) => ({
    id: index + 1,
    name,
    status: "waiting",
    tasks: []
  }));
}

module.exports = { getEmployees };
