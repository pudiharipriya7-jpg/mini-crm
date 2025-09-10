const express = require('express');
const { body, validationResult } = require('express-validator');
const Customer = require('../models/Customer');
const Lead = require('../models/Lead');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, [body('name').notEmpty()], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const customer = new Customer({ ...req.body, ownerId: req.user.id });
  await customer.save();
  res.json(customer);
});

router.get('/', authMiddleware, async (req, res) => {
  const search = req.query.search || '';
  const filter = search ? { name: new RegExp(search, 'i') } : {};
  const customers = await Customer.find(filter).sort({ createdAt: -1 });
  res.json(customers);
});

router.get('/:id', authMiddleware, async (req, res) => {
  const customer = await Customer.findById(req.params.id);
  const leads = await Lead.find({ customerId: req.params.id });
  res.json({ customer, leads });
})
router.put('/:id', authMiddleware, async (req, res) => {
  const updated = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

router.delete('/:id', authMiddleware, async (req, res) => {
  await Lead.deleteMany({ customerId: req.params.id });
  await Customer.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

router.post('/:id/leads', authMiddleware, [body('title').notEmpty()], async (req, res) => {
  const lead = new Lead({ ...req.body, customerId: req.params.id });
  await lead.save();
  res.json(lead);
});

router.put('/:id/leads/:leadId', authMiddleware, async (req, res) => {
  const updated = await Lead.findByIdAndUpdate(req.params.leadId, req.body, { new: true });
  res.json(updated);
});

router.delete('/:id/leads/:leadId', authMiddleware, async (req, res) => {
  await Lead.findByIdAndDelete(req.params.leadId);
  res.json({ message: 'Lead deleted' });
});

module.exports = router;
