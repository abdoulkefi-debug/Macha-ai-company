
const activities = [];

function addActivity(type, description, status = "completed") {
  const activity = {
    id: activities.length + 1,
    type,
    description,
    status,
    date: new Date().toISOString()
  };

  activities.push(activity);
  return activity;
}

function getActivities() {
  return activities;
}

function clearActivities() {
  activities.length = 0;
}

module.exports = {
  addActivity,
  getActivities,
  clearActivities
};
