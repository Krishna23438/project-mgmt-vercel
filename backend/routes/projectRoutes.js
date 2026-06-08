const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const {
  getProjects,
  createProject,
  getProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController');
const { createTask } = require('../controllers/taskController');

// All routes protected
router.use(protect);

router.get('/',    getProjects);
router.post('/',   createProject);
router.get('/:id', getProject);
router.put('/:id', updateProject);
router.delete('/:id', deleteProject);
router.post('/:id/tasks', createTask);

module.exports = router;
