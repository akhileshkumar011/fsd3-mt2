const Item = require('../models/Item');

const FIELDS = [
  'itemName', 'description', 'reportType', 'category', 'location',
  'reportDate', 'studentName', 'rollNumber', 'contactEmail', 'status',
];

// Accept only known fields from the request body
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const notFound = (res) => res.status(404).json({ message: 'Item not found' });

exports.createItem = async (req, res) => {
  const data = pick(req.body);
  data.status = 'Open'; // every new report starts as Open
  res.status(201).json(await Item.create(data));
};

exports.getItems = async (req, res) => {
  const { search, reportType, category, status } = req.query;
  const filter = {};
  if (search) filter.itemName = { $regex: escapeRegex(String(search)), $options: 'i' };
  if (reportType) filter.reportType = String(reportType);
  if (category) filter.category = String(category);
  if (status) filter.status = String(status);
  res.json(await Item.find(filter).sort({ createdAt: -1 }));
};

exports.getItem = async (req, res) => {
  const item = await Item.findById(req.params.id);
  return item ? res.json(item) : notFound(res);
};

exports.updateItem = async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) return notFound(res);
  item.set(pick(req.body));
  res.json(await item.save()); // save() runs all schema validators
};

exports.deleteItem = async (req, res) => {
  const item = await Item.findByIdAndDelete(req.params.id);
  return item ? res.json({ message: 'Item report deleted' }) : notFound(res);
};
