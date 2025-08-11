const express = require('express');
const router = express.Router();
const Employee = require('../models/employeeModels');

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

function employeeroutes(nav) {
  
  router.get('/', async (req, res) => {
    try {
      const data = await Employee.find();
      res.render("home", { title: 'EJS', data, nav });
    } catch (err) {
      res.status(500).send(err.message);
    }
  });

  router.get('/form', (req, res) => {
    res.render("addemployee", { title: "Add Employee", nav, employee: null, index: null });
  });

  router.get('/edit/:id', async (req, res) => {
    try {
      const employee = await Employee.findById(req.params.id);
      res.render("addemployee", { title: "Edit Employee", nav, employee, index: req.params.id });
    } catch (err) {
      res.status(500).send(err.message);
    }
  });

  // Add employee
  router.post('/add', async (req, res) => {
    try {
      await Employee.create(req.body);
      res.redirect('/basic');
    } catch (err) {
      res.status(500).send(err.message);
    }
  });

  // Update employee
  router.post('/update/:id', async (req, res) => {
    try {
      await Employee.findByIdAndUpdate(req.params.id, req.body);
      res.redirect('/basic');
    } catch (err) {
      res.status(500).send(err.message);
    }
  });

  // Delete employee
  router.post('/delete/:id', async (req, res) => {
    try {
      await Employee.findByIdAndDelete(req.params.id);
      res.redirect('/basic');
    } catch (err) {
      res.status(500).send(err.message);
    }
  });

  return router;
}

module.exports = employeeroutes;